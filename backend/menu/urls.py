from django.urls import path
from . import views

urlpatterns = [
    # Category endpoints
    path('categories/', views.category_list_create_view, name='category-list-create'),
    path('categories/<int:pk>/', views.category_detail_view, name='category-detail'),

    # Food item endpoints
    path('foods/', views.food_list_create_view, name='food-list-create'),
    path('foods/<int:pk>/', views.food_detail_view, name='food-detail'),
]