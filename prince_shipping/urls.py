from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet, AddressViewSet, ShipmentViewSet,
    OrderViewSet, PaymentViewSet, ShipmentEventViewSet,
    MyTokenObtainPairView, paynow_initiate
)
from rest_framework_simplejwt.views import TokenRefreshView
from django.shortcuts import redirect

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'addresses', AddressViewSet)
router.register(r'shipments', ShipmentViewSet)
router.register(r'orders', OrderViewSet)
router.register(r'payments', PaymentViewSet)
router.register(r'shipment-events', ShipmentEventViewSet)

def redirect_to_admin(request):
    return redirect('/admin/')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', redirect_to_admin),  # This will redirect the root URL to /admin/
    path('api/', include(router.urls)),
    path('api/token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/paynow/initiate/', paynow_initiate, name='paynow_initiate'),
]

