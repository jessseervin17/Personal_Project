from django.db import models
from user_app.models import Adventurer

# Create your models here.
class Trip(models.Model):
    user = models.ForeignKey(Adventurer, on_delete=models.CASCADE, related_name='trips')
    name=models.CharField(max_length=225)
    location=models.CharField(max_length=225)
    date=models.CharField(max_length=225, validators=[])
    description=models.CharField(max_length=500, blank=True, null=True)
    #activities