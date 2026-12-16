from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Sum, Count
from datetime import date
from accounts.models import User
from menu.models import Category, FoodItem
from orders.models import Order
from payments.models import Payment
from .serializers import DashboardSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_view(request):
    """GET: Dashboard statistics (admin only)."""
    if request.user.role != 'admin':
        return Response(
            {'error': 'Only administrators can view dashboard statistics.'},
            status=status.HTTP_403_FORBIDDEN
        )

    today = date.today()

    total_items = FoodItem.objects.count()
    total_categories = Category.objects.count()
    total_customers = User.objects.filter(role='customer').count()
    total_orders = Order.objects.count()
    todays_orders = Order.objects.filter(created_at__date=today).count()

    # Total sales: sum of order totals for paid orders, excluding cancelled
    paid_order_ids = Payment.objects.filter(status='paid').values_list('order_id', flat=True)
    total_sales_result = Order.objects.filter(
        id__in=paid_order_ids
    ).exclude(status='cancelled').aggregate(
        total=Sum('total_amount')
    )['total']
    total_sales = round(total_sales_result, 2) if total_sales_result is not None else 0

    # Recent orders (last 5)
    recent_orders = Order.objects.select_related('customer').order_by('-created_at')[:5]
    recent_orders_data = [
        {
            'order_number': order.order_number,
            'customer': order.customer.email,
            'total_amount': str(order.total_amount),
            'status': order.status,
            'created_at': order.created_at,
        }
        for order in recent_orders
    ]

    data = {
        'total_items': total_items,
        'total_categories': total_categories,
        'total_customers': total_customers,
        'total_orders': total_orders,
        'todays_orders': todays_orders,
        'total_sales': total_sales,
        'recent_orders': recent_orders_data,
    }

    serializer = DashboardSerializer(data=data)
    serializer.is_valid(raise_exception=True)
    return Response(serializer.data, status=status.HTTP_200_OK)
