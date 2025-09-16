from rest_framework import serializers
from .models import User, Shipment, Order, Payment, Address, ShipmentEvent
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['id', 'email', 'name', 'mobile', 'password', 'is_active', 'is_staff', 'is_superuser']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user

class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ['id', 'name', 'street', 'city', 'state', 'postal_code', 'country']

class ShipmentSerializer(serializers.ModelSerializer):
    origin = AddressSerializer(write_only=True)
    destination = AddressSerializer(write_only=True)
    origin_obj = AddressSerializer(source='origin', read_only=True)
    destination_obj = AddressSerializer(source='destination', read_only=True)

    class Meta:
        model = Shipment
        fields = [
            'id', 'tracking_number', 'service_name', 'origin', 'destination', 'origin_obj', 'destination_obj',
            'status', 'estimated_delivery'
        ]

    def create(self, validated_data):
        print("ShipmentSerializer.create() called with validated_data:", validated_data)
        origin_data = validated_data.pop('origin')
        destination_data = validated_data.pop('destination')
        print("  origin_data:", origin_data)
        print("  destination_data:", destination_data)
        try:
            origin, _ = Address.objects.get_or_create(**origin_data)
            destination, _ = Address.objects.get_or_create(**destination_data)
            shipment = Shipment.objects.create(origin=origin, destination=destination, **validated_data)
            print("  Shipment created:", shipment)
            return shipment
        except Exception as e:
            print("  ERROR in ShipmentSerializer.create():", e)
            raise

class OrderSerializer(serializers.ModelSerializer):
    shipment = serializers.PrimaryKeyRelatedField(queryset=Shipment.objects.all())
    shipment_obj = ShipmentSerializer(source='shipment', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'shipment', 'shipment_obj', 'customer',
            'service', 'date', 'status', 'created_at', 'updated_at'
        ]

class PaymentSerializer(serializers.ModelSerializer):
    order = OrderSerializer(read_only=True)
    order_id = serializers.PrimaryKeyRelatedField(
        queryset=Order.objects.all(), source='order', write_only=True
    )

    class Meta:
        model = Payment
        fields = [
            'id', 'order', 'order_id', 'amount', 'date', 'method',
            'created_at', 'updated_at'
        ]

class ShipmentEventSerializer(serializers.ModelSerializer):
    shipment = ShipmentSerializer(read_only=True)
    shipment_id = serializers.PrimaryKeyRelatedField(
        queryset=Shipment.objects.all(), source='shipment', write_only=True
    )
    created_by = UserSerializer(read_only=True)
    updated_by = UserSerializer(read_only=True)

    class Meta:
        model = ShipmentEvent
        fields = [
            'id', 'shipment', 'shipment_id', 'status', 'timestamp', 'location',
            'note', 'created_by', 'updated_by'
        ]

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = 'email'

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = {
            'id': self.user.id,
            'email': self.user.email,
            'name': self.user.name,
            'phone': self.user.mobile,  # Add this line
        }
        return data