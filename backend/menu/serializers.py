from rest_framework import serializers
from .models import Category, FoodItem


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for food categories."""

    class Meta:
        model = Category
        fields = ('id', 'name', 'description', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class CategoryCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating/updating categories (admin only)."""

    class Meta:
        model = Category
        fields = ('name', 'description')


class FoodItemSerializer(serializers.ModelSerializer):
    """Serializer for food items (read)."""
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = FoodItem
        fields = (
            'id', 'name', 'description', 'image', 'category', 'category_name',
            'price', 'is_available', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')


class FoodItemCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating/updating food items (admin only)."""

    class Meta:
        model = FoodItem
        fields = ('name', 'description', 'image', 'category', 'price', 'is_available')

    def validate_price(self, value):
        if value <= 0:
            raise serializers.ValidationError("Price must be greater than zero.")
        return value