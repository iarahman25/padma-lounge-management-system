from django.urls import path
from . import views

urlpatterns = [
    path('place/', views.place_order_view, name='place-order'),
    path('', views.order_list_view, name='order-list'),
    path('<int:pk>/', views.order_detail_view, name='order-detail'),
    path('<int:pk>/status/', views.order_status_update_view, name='order-status-update'),
]