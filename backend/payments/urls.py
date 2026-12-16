from django.urls import path
from . import views

urlpatterns = [
    path('', views.create_payment_view, name='create-payment'),
    path('list/', views.payment_list_view, name='payment-list'),
    path('<int:pk>/', views.payment_detail_view, name='payment-detail'),
    path('bill/<int:order_id>/', views.order_bill_view, name='order-bill'),
]