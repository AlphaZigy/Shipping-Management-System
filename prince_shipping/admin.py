from django.contrib import admin
from .models import User, Shipment, Order, Payment, Address, ShipmentEvent

admin.site.register(User)
admin.site.register(Shipment)
admin.site.register(Order)
admin.site.register(Payment)
admin.site.register(Address)
admin.site.register(ShipmentEvent)

admin.site.site_header = "Prince Shipping Administration"
admin.site.site_title = "Prince Shipping Admin Portal"
admin.site.index_title = "Welcome to the Prince Shipping Admin Area"