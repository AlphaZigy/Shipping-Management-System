from rest_framework import viewsets, permissions
from rest_framework.permissions import IsAdminUser, AllowAny
from .models import User, Shipment, Order, Payment, Address, ShipmentEvent
from .serializers import (
    UserSerializer, ShipmentSerializer, OrderSerializer,
    PaymentSerializer, AddressSerializer, ShipmentEventSerializer,
    MyTokenObtainPairSerializer
)
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import MyTokenObtainPairSerializer
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
from paynow import Paynow

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAdminUser()]

class AddressViewSet(viewsets.ModelViewSet):
    queryset = Address.objects.all()
    serializer_class = AddressSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Address.objects.all()

    def perform_create(self, serializer):
        serializer.save()

class ShipmentViewSet(viewsets.ModelViewSet):
    queryset = Shipment.objects.all()
    serializer_class = ShipmentSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        print("SHIPMENT POST DATA:", request.data)
        serializer = self.get_serializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
        except Exception as e:
            print("SHIPMENT SERIALIZER ERRORS:", serializer.errors)
            raise
        self.perform_create(serializer)
        print("SHIPMENT RESPONSE DATA:", serializer.data)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    @action(detail=False, methods=['get'], url_path='track/(?P<tracking_number>[^/.]+)')
    def track(self, request, tracking_number=None):
        try:
            shipment = Shipment.objects.get(tracking_number=tracking_number)
        except Shipment.DoesNotExist:
            return Response({'error': 'Shipment not found.'}, status=404)
        serializer = self.get_serializer(shipment)
        return Response(serializer.data)

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        email = self.request.query_params.get('email')
        if email:
            return Order.objects.filter(user__email=email)
        return Order.objects.none()  # Return empty if no email provided

    def perform_create(self, serializer):
        email = self.request.data.get('email') or self.request.data.get('customer')
        user = None
        if email:
            try:
                user = User.objects.get(email=email)
            except User.DoesNotExist:
                pass  
        serializer.save(user=user)

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [permissions.AllowAny]

class ShipmentEventViewSet(viewsets.ModelViewSet):
    queryset = ShipmentEvent.objects.all()
    serializer_class = ShipmentEventSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def paynow_initiate(request):
    """
    Initiate a Paynow payment.
    Expects: {
        "amount": float,
        "reference": str,
        "email": str,
        "phone": str,
        "method": "ecocash"|"onemoney"|"telecash"|"card",
        "order_id": int
    }
    """
    data = request.data
    amount = data.get('amount')
    reference = data.get('reference')
    email = data.get('email')
    phone = data.get('phone')
    method = data.get('method', '').lower()
    order_id = data.get('order_id')

    if not all([amount, reference, email, phone, method, order_id]):
        return Response({'error': 'Missing required fields.'}, status=status.HTTP_400_BAD_REQUEST)

    paynow = Paynow(
        settings.PAYNOW_INTEGRATION_ID,
        settings.PAYNOW_INTEGRATION_KEY,
        settings.PAYNOW_RETURN_URL,
        settings.PAYNOW_RESULT_URL
    )

    payment = paynow.create_payment(reference, email)
    payment.add('Order', amount)

    from .models import Order, Payment as PaymentModel
    from datetime import date

    try:
        order_obj = Order.objects.get(id=order_id)
    except Order.DoesNotExist:
        return Response({'error': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)

    if method in ['ecocash', 'onemoney', 'telecash']:
        # Mobile money
        response = paynow.send_mobile(payment, phone, method)
        if response.success:
            # Save payment record
            PaymentModel.objects.create(
                order=order_obj,
                amount=amount,
                date=date.today(),
                method=method
            )
            return Response({
                'success': True,
                'poll_url': response.poll_url,
                'instructions': response.instructions,
                'status': response.status
            })
        else:
            # Print for debugging
            print("Paynow response (failure):", response.__dict__)
            return Response({'error': getattr(response, 'message', str(response))}, status=status.HTTP_400_BAD_REQUEST)
    elif method == 'card':
        # Card payment (redirect)
        response = paynow.send(payment)  # <-- FIXED
        if response.success:
            # Save payment record
            PaymentModel.objects.create(
                order=order_obj,
                amount=amount,
                date=date.today(),
                method=method
            )
            return Response({
                'success': True,
                'redirect_url': response.redirect_url
            })
        else:
            # Print for debugging
            print("Paynow response (failure):", response.__dict__)
            return Response({'error': getattr(response, 'message', str(response))}, status=status.HTTP_400_BAD_REQUEST)
    else:
        return Response({'error': 'Invalid payment method.'}, status=status.HTTP_400_BAD_REQUEST)