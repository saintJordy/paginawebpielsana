from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CartView, CartItemViewSet, CreateOrderView

router = DefaultRouter()
router.register(r'items', CartItemViewSet, basename='cart-items')

urlpatterns = [
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/', include(router.urls)),
    path('orders/', CreateOrderView.as_view(), name='create-order'),
]
