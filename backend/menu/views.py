from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Category, FoodItem
from .serializers import (
    CategorySerializer, CategoryCreateSerializer,
    FoodItemSerializer, FoodItemCreateSerializer
)


# ============================================================================
# CATEGORY VIEWS
# ============================================================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def category_list_create_view(request):
    """GET: List all categories. POST: Create a new category (admin only)."""
    if request.method == 'GET':
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    elif request.method == 'POST':
        if request.user.role != 'admin':
            return Response(
                {'error': 'Only administrators can create categories.'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer = CategoryCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def category_detail_view(request, pk):
    """GET, PUT, DELETE for a specific category (admin only for PUT/DELETE)."""
    category = get_object_or_404(Category, pk=pk)

    if request.method == 'GET':
        serializer = CategorySerializer(category)
        return Response(serializer.data, status=status.HTTP_200_OK)

    if request.user.role != 'admin':
        return Response(
            {'error': 'Only administrators can modify categories.'},
            status=status.HTTP_403_FORBIDDEN
        )

    if request.method == 'PUT':
        serializer = CategoryCreateSerializer(category, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        category.delete()
        return Response(
            {'message': 'Category deleted successfully.'},
            status=status.HTTP_200_OK
        )


# ============================================================================
# FOOD ITEM VIEWS
# ============================================================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def food_list_create_view(request):
    """GET: List food items (available for customers, all for admin).
    POST: Create a new food item (admin only)."""
    if request.method == 'GET':
        if request.user.role == 'admin':
            foods = FoodItem.objects.all()
        else:
            foods = FoodItem.objects.filter(is_available=True)
        serializer = FoodItemSerializer(foods, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    elif request.method == 'POST':
        if request.user.role != 'admin':
            return Response(
                {'error': 'Only administrators can add food items.'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer = FoodItemCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(created_by=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def food_detail_view(request, pk):
    """GET, PUT, DELETE for a specific food item."""
    food = get_object_or_404(FoodItem, pk=pk)

    if request.method == 'GET':
        # Customers can only view available foods
        if request.user.role != 'admin' and not food.is_available:
            return Response(
                {'error': 'This food item is not available.'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = FoodItemSerializer(food)
        return Response(serializer.data, status=status.HTTP_200_OK)

    if request.user.role != 'admin':
        return Response(
            {'error': 'Only administrators can modify food items.'},
            status=status.HTTP_403_FORBIDDEN
        )

    if request.method == 'PUT':
        serializer = FoodItemCreateSerializer(food, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        food.delete()
        return Response(
            {'message': 'Food item deleted successfully.'},
            status=status.HTTP_200_OK
        )
