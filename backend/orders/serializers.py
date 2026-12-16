from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    """Serializer for order items (read)."""
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItem
        fields = ('id', 'food_name', 'unit_price', 'quantity', 'subtotal')
        read_only_fields = ('id',)


class OrderItemCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating order items."""

    class Meta:
        model = OrderItem
        fields = ('food_item', 'quantity')

    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError("Quantity must be greater than zero.")
        return value


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for orders (read)."""
    items = OrderItemSerializer(many=True, read_only=True)
    customer_email = serializers.CharField(source='customer.email', read_only=True)

    class Meta:
        model = Order
        fields = (
            'id', 'order_number', 'customer', 'customer_email',
            'items', 'total_amount', 'status', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'order_number', 'customer', 'total_amount', 'created_at', 'updated_at')


class OrderCreateSerializer(serializers.Serializer):
    """Serializer for placing a new order from cart."""
    pass  # No input needed - order is created from cart


class OrderStatusUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating order status (admin/staff only)."""

    class Meta:
        model = Order
        fields = ('status',)

    def validate_status(self, value):
        valid_statuses = dict(Order.STATUS_CHOICES).keys()
        if value not in valid_statuses:
            raise serializers.ValidationError(f"Invalid status. Must be one of: {', '.join(valid_statuses)}")
        return value