from django.db import models
from accounts.models import User


class Category(models.Model):
    """Food categories for Padma Lounge menu (e.g., Fast Food, Pizza, Drinks)."""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'menu_category'
        verbose_name = 'Category'
        verbose_name_plural = 'Categories'
        ordering = ['name']

    def __str__(self):
        return self.name


class FoodItem(models.Model):
    """Menu items available at Padma Lounge."""
    name = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='foods/', blank=True, null=True)
    category = models.ForeignKey(
        Category, on_delete=models.CASCADE, related_name='food_items'
    )
    price = models.DecimalField(max_digits=10, decimal_places=2)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True, related_name='created_foods'
    )

    class Meta:
        db_table = 'menu_fooditem'
        verbose_name = 'Food Item'
        verbose_name_plural = 'Food Items'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} (${self.price})"
