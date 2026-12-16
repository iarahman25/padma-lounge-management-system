from django.urls import path
from . import views

urlpatterns = [
    path('tables/', views.table_list_create_view, name='table-list-create'),
    path('tables/<int:pk>/', views.table_detail_view, name='table-detail'),
]