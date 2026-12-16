from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer, CartItemCreateSerializer


def get_or_create_cart(user):
    """Get or create a cart for the user."""
    cart, created = Cart.objects.get_or_create(user=user)
    return cart


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def cart_view(request):
    """GET: View the current user's cart with backend-calculated totals."""
    cart = get_or_create_cart(request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart_view(request):
    """POST: Add a food item to the cart. Price is taken from backend."""
    cart = get_or_create_cart(request.user)
    serializer = CartItemCreateSerializer(data=request.data)

    if serializer.is_valid():
        # Security: food_item is already resolved to a FoodItem object by DRF
        food_item = serializer.validated_data['food_item']
        quantity = serializer.validated_data['quantity']

        # Security: Verify food item is available
        if not food_item.is_available:
            return Response(
                {'error': 'This food item is not available.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Security: Price is always from backend, never from frontend
        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            food_item=food_item,
            defaults={'quantity': quantity}
        )

        if not created:
            cart_item.quantity += quantity
            cart_item.save()

        return Response(CartSerializer(cart).data, status=status.HTTP_200_OK)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def cart_item_view(request, item_id):
    """PUT: Update cart item quantity. DELETE: Remove item from cart."""
    cart = get_or_create_cart(request.user)
    cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)

    if request.method == 'PUT':
        quantity = request.data.get('quantity')
        if quantity is None:
            return Response(
                {'error': 'Quantity is required.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            quantity = int(quantity)
        except (ValueError, TypeError):
            return Response(
                {'error': 'Quantity must be a valid number.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if quantity <= 0:
            return Response(
                {'error': 'Quantity must be greater than zero.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item.quantity = quantity
        cart_item.save()
        return Response(CartSerializer(cart).data, status=status.HTTP_200_OK)

    elif request.method == 'DELETE':
        cart_item.delete()
        return Response(
            {'message': 'Item removed from cart.', 'cart': CartSerializer(cart).data},
            status=status.HTTP_200_OK
        )


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def clear_cart_view(request):
    """DELETE: Clear all items from the cart."""
    cart = get_or_create_cart(request.user)
    cart.items.all().delete()
    return Response(
        {'message': 'Cart cleared.', 'cart': CartSerializer(cart).data},
        status=status.HTTP_200_OK
    )
