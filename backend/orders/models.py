from django.db import models
from accounts.models import User
from menu.models import FoodItem


class Order(models.Model):
    """Customer orders at Padma Lounge."""

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('preparing', 'Preparing'),
        ('ready', 'Ready'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    order_number = models.CharField(max_length=20, unique=True, blank=True)
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'orders_order'
        verbose_name = 'Order'
        verbose_name_plural = 'Orders'
        ordering = ['-created_at']

    def __str__(self):
        return f"Order {self.order_number} - {self.customer.email}"

    def save(self, *args, **kwargs):
        if not self.order_number:
            # Generate order number like PL-20261216-0001
            from django.utils import timezone
            date_str = timezone.now().strftime('%Y%m%d')
            last_order = Order.objects.filter(
                order_number__startswith=f'PL-{date_str}-'
            ).order_by('-order_number').first()
            if last_order:
                last_num = int(last_order.order_number.split('-')[-1])
                new_num = last_num + 1
            else:
                new_num = 1
            self.order_number = f'PL-{date_str}-{new_num:04d}'
        super().save(*args, **kwargs)


class OrderItem(models.Model):
    """Individual items within an order (price snapshot at ordering)."""
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    food_item = models.ForeignKey(FoodItem, on_delete=models.CASCADE)
    food_name = models.CharField(max_length=200)  # Snapshot of name at ordering
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)  # Snapshot price
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        db_table = 'orders_orderitem'
        verbose_name = 'Order Item'
        verbose_name_plural = 'Order Items'

    def __str__(self):
        return f"{self.quantity}x {self.food_name} @ ${self.unit_price}"

    @property
    def subtotal(self):
        return self.unit_price * self.quantity
