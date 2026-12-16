from rest_framework import serializers
from .models import Cart, CartItem
from menu.serializers import FoodItemSerializer


class CartItemSerializer(serializers.ModelSerializer):
    """Serializer for cart items (read)."""
    food_item = FoodItemSerializer(read_only=True)
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = CartItem
        fields = ('id', 'food_item', 'quantity', 'subtotal', 'added_at')
        read_only_fields = ('id', 'added_at')


class CartItemCreateSerializer(serializers.ModelSerializer):
    """Serializer for adding items to cart."""

    class Meta:
        model = CartItem
        fields = ('food_item', 'quantity')

    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError("Quantity must be greater than zero.")
        return value


class CartSerializer(serializers.ModelSerializer):
    """Serializer for cart (read)."""
    items = CartItemSerializer(many=True, read_only=True)
    total_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    item_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Cart
        fields = ('id', 'user', 'items', 'total_price', 'item_count', 'created_at', 'updated_at')
        read_only_fields = ('id', 'user', 'created_at', 'updated_at')