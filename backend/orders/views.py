from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.db import transaction
from .models import Order, OrderItem
from .serializers import OrderSerializer, OrderStatusUpdateSerializer
from cart.models import Cart, CartItem


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def place_order_view(request):
    """POST: Place a new order from the customer's cart.
    Prices are snapshotted from backend at time of ordering."""
    customer = request.user

    # Only customers can place orders
    if customer.role != 'customer':
        return Response(
            {'error': 'Only customers can place orders.'},
            status=status.HTTP_403_FORBIDDEN
        )

    # Get customer's cart
    try:
        cart = Cart.objects.get(user=customer)
    except Cart.DoesNotExist:
        return Response(
            {'error': 'Cart not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    cart_items = cart.items.all()
    if not cart_items:
        return Response(
            {'error': 'Cart is empty. Add items before placing an order.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Verify all items are still available
    for item in cart_items:
        if not item.food_item.is_available:
            return Response(
                {'error': f"{item.food_item.name} is no longer available."},
                status=status.HTTP_400_BAD_REQUEST
            )

    # Create order with backend-calculated total
    with transaction.atomic():
        order = Order.objects.create(customer=customer, total_amount=0)

        total = 0
        for item in cart_items:
            OrderItem.objects.create(
                order=order,
                food_item=item.food_item,
                food_name=item.food_item.name,
                unit_price=item.food_item.price,  # Price snapshot from backend
                quantity=item.quantity
            )
            total += item.subtotal

        order.total_amount = total
        order.save()

        # Clear the cart after placing order
        cart.items.all().delete()

    serializer = OrderSerializer(order)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_list_view(request):
    """GET: List orders - customers see their own, admins see all."""
    if request.user.role == 'admin':
        orders = Order.objects.all()
    else:
        orders = Order.objects.filter(customer=request.user)

    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_detail_view(request, pk):
    """GET: Get details of a specific order."""
    if request.user.role == 'admin':
        order = get_object_or_404(Order, pk=pk)
    else:
        order = get_object_or_404(Order, pk=pk, customer=request.user)

    serializer = OrderSerializer(order)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def order_status_update_view(request, pk):
    """PATCH: Update order status (admin/staff only)."""
    if request.user.role not in ('admin', 'staff'):
        return Response(
            {'error': 'Only administrators and staff can update order status.'},
            status=status.HTTP_403_FORBIDDEN
        )

    order = get_object_or_404(Order, pk=pk)
    serializer = OrderStatusUpdateSerializer(order, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()
        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
