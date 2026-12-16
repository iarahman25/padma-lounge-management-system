from rest_framework import serializers
from .models import RestaurantTable


class RestaurantTableSerializer(serializers.ModelSerializer):
    """Serializer for restaurant tables (read)."""

    class Meta:
        model = RestaurantTable
        fields = ('id', 'table_number', 'seating_capacity', 'status', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class RestaurantTableCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating/updating tables (admin only)."""

    class Meta:
        model = RestaurantTable
        fields = ('table_number', 'seating_capacity', 'status')

    def validate_table_number(self, value):
        if value <= 0:
            raise serializers.ValidationError("Table number must be greater than zero.")
        return value

    def validate_seating_capacity(self, value):
        if value <= 0:
            raise serializers.ValidationError("Seating capacity must be greater than zero.")
        return value