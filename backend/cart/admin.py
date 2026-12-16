from django.contrib import admin
from .models import Cart, CartItem


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ('user', 'created_at', 'total_price', 'item_count')
    search_fields = ('user__email',)
    ordering = ('-created_at',)


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ('cart', 'food_item', 'quantity', 'subtotal', 'added_at')
    list_filter = ('added_at',)
    search_fields = ('cart__user__email', 'food_item__name')
    ordering = ('-added_at',)
