from django.db import models
from accounts.models import User
from menu.models import FoodItem


class Cart(models.Model):
    """Shopping cart for each customer at Padma Lounge."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='cart')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'cart_cart'
        verbose_name = 'Cart'
        verbose_name_plural = 'Carts'

    def __str__(self):
        return f"Cart for {self.user.email}"

    @property
    def total_price(self):
        """Calculate total price on the backend."""
        return sum(item.subtotal for item in self.items.all())

    @property
    def item_count(self):
        """Total number of items in cart."""
        return sum(item.quantity for item in self.items.all())


class CartItem(models.Model):
    """Individual items in a shopping cart."""
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    food_item = models.ForeignKey(FoodItem, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'cart_cartitem'
        verbose_name = 'Cart Item'
        verbose_name_plural = 'Cart Items'
        unique_together = ('cart', 'food_item')

    def __str__(self):
        return f"{self.quantity}x {self.food_item.name} in {self.cart.user.email}'s cart"

    @property
    def subtotal(self):
        """Calculate subtotal using current food item price from backend."""
        return self.food_item.price * self.quantity
