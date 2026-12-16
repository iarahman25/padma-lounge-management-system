from django.urls import path
from . import views

urlpatterns = [
    path('', views.cart_view, name='cart-view'),
    path('items/', views.add_to_cart_view, name='add-to-cart'),
    path('items/<int:item_id>/', views.cart_item_view, name='cart-item-detail'),
    path('clear/', views.clear_cart_view, name='clear-cart'),
]