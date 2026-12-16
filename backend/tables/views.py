from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import RestaurantTable
from .serializers import RestaurantTableSerializer, RestaurantTableCreateSerializer


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def table_list_create_view(request):
    """GET: List all tables. POST: Create a new table (admin only)."""
    if request.method == 'GET':
        tables = RestaurantTable.objects.all()
        serializer = RestaurantTableSerializer(tables, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    elif request.method == 'POST':
        if request.user.role != 'admin':
            return Response(
                {'error': 'Only administrators can manage tables.'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer = RestaurantTableCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE', 'PATCH'])
@permission_classes([IsAuthenticated])
def table_detail_view(request, pk):
    """GET, PUT, PATCH, DELETE for a specific table."""
    table = get_object_or_404(RestaurantTable, pk=pk)

    if request.method == 'GET':
        serializer = RestaurantTableSerializer(table)
        return Response(serializer.data, status=status.HTTP_200_OK)

    if request.user.role != 'admin':
        return Response(
            {'error': 'Only administrators can modify tables.'},
            status=status.HTTP_403_FORBIDDEN
        )

    if request.method == 'PUT':
        serializer = RestaurantTableCreateSerializer(table, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'PATCH':
        # Partial update for status changes
        serializer = RestaurantTableCreateSerializer(table, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        table.delete()
        return Response(
            {'message': 'Table deleted successfully.'},
            status=status.HTTP_200_OK
        )
