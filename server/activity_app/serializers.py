from rest_framework import serializers
from .models import Activity

class ActivitySerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Activity
        fields = [
            "id",
            "trip",
            "name",
            "equipment",
            "description"
        ]