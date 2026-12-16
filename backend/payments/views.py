from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.db import transaction
from orders.models import Order
from .models import Payment
from .serializers import PaymentSerializer, PaymentCreateSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_payment_view(request):
    """POST: Create a payment for an order (simulated payment process).
    Customers can only pay for their own orders."""
    serializer = PaymentCreateSerializer(data=request.data)

    if serializer.is_valid():
        order = serializer.validated_data['order']
        payment_method = serializer.validated_data['payment_method']
        amount = serializer.validated_data['amount']

        # Security: Customers can only pay for their own orders
        if request.user.role == 'customer' and order.customer != request.user:
            return Response(
                {'error': 'You can only pay for your own orders.'},
                status=status.HTTP_403_FORBIDDEN
            )

        with transaction.atomic():
            payment = Payment.objects.create(
                order=order,
                payment_method=payment_method,
                amount=amount,
                status='pending'
            )

            # Simulate payment processing
            # In production, this would integrate with a real payment gateway
            payment.mark_as_paid(
                transaction_id=f"TXN-{payment.id}-{order.order_number}"
            )

        return Response(PaymentSerializer(payment).data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def payment_list_view(request):
    """GET: List payments - customers see their own, admins see all."""
    if request.user.role == 'admin':
        payments = Payment.objects.all()
    else:
        payments = Payment.objects.filter(order__customer=request.user)

    serializer = PaymentSerializer(payments, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def payment_detail_view(request, pk):
    """GET: Get details of a specific payment."""
    if request.user.role == 'admin':
        payment = get_object_or_404(Payment, pk=pk)
    else:
        payment = get_object_or_404(Payment, pk=pk, order__customer=request.user)

    serializer = PaymentSerializer(payment)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_bill_view(request, order_id):
    """GET: Generate a bill for an order."""
    if request.user.role == 'admin':
        order = get_object_or_404(Order, pk=order_id)
    else:
        order = get_object_or_404(Order, pk=order_id, customer=request.user)

    try:
        payment = order.payment
        has_payment = True
        payment_status = payment.status
        payment_method = payment.payment_method
    except Payment.DoesNotExist:
        has_payment = False
        payment_status = None
        payment_method = None

    bill = {
        'order_number': order.order_number,
        'customer_name': order.customer.get_full_name() or order.customer.username,
        'customer_email': order.customer.email,
        'order_date': order.created_at,
        'status': order.status,
        'items': [
            {
                'food_name': item.food_name,
                'unit_price': str(item.unit_price),
                'quantity': item.quantity,
                'subtotal': str(item.subtotal),
            }
            for item in order.items.all()
        ],
        'subtotal': str(order.total_amount),
        'tax': '0.00',
        'total': str(order.total_amount),
        'payment': {
            'has_payment': has_payment,
            'status': payment_status,
            'method': payment_method,
        } if has_payment else None,
    }

    return Response(bill, status=status.HTTP_200_OK)
