from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    """Serializer for payments (read)."""
    order_number = serializers.CharField(source='order.order_number', read_only=True)
    customer_email = serializers.CharField(source='order.customer.email', read_only=True)

    class Meta:
        model = Payment
        fields = (
            'id', 'order', 'order_number', 'customer_email',
            'payment_method', 'amount', 'status', 'transaction_id',
            'paid_at', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'order', 'status', 'paid_at', 'created_at', 'updated_at')


class PaymentCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating a payment (simulated)."""

    class Meta:
        model = Payment
        fields = ('order', 'payment_method', 'amount')

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError("Amount must be greater than zero.")
        return value

    def validate(self, attrs):
        order = attrs.get('order')
        amount = attrs.get('amount')

        if order and amount:
            # Security: Payment amount must match order total
            if amount != order.total_amount:
                raise serializers.ValidationError(
                    {"amount": f"Payment amount must match order total of ${order.total_amount}."}
                )

        # Check if payment already exists for this order
        if order and Payment.objects.filter(order=order).exists():
            raise serializers.ValidationError(
                {"order": "A payment already exists for this order."}
            )

        return attrs