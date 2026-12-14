from django.db import models
from user_app.models import Adventurer
from django.core.validators import RegexValidator

# Create your models here.
class Trip(models.Model):
    user = models.ForeignKey(Adventurer, on_delete=models.CASCADE, related_name='trips')
    name=models.CharField(max_length=225)
    location=models.CharField(max_length=225)
    start_date=models.CharField(max_length=10, default="0000-00-00", validators=[
        RegexValidator(
            r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$"
        )
    ])
    end_date=models.CharField(max_length=10, null=True, blank=True, validators=[
        RegexValidator(
            r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$"
        )
    ])
    description=models.CharField(max_length=500, blank=True, null=True)
    #activities