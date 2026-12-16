from rest_framework import serializers


class DashboardSerializer(serializers.Serializer):
    """Serializer for dashboard statistics."""

    total_items = serializers.IntegerField()
    total_categories = serializers.IntegerField()
    total_customers = serializers.IntegerField()
    total_orders = serializers.IntegerField()
    todays_orders = serializers.IntegerField()
    total_sales = serializers.DecimalField(max_digits=20, decimal_places=2)
    recent_orders = serializers.ListField(child=serializers.DictField())
