from django.db import models
from trip_app.models import Trip

# Create your models here.
class Activity(models.Model):
    trip=models.ForeignKey(Trip, on_delete=models.CASCADE, related_name="activities")
    name=models.CharField(max_length=225)
    equipment=models.CharField(max_length=255, null=True, blank=True)
    description=models.CharField(max_length=500, null=True, blank=True)