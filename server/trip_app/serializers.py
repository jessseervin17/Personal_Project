from rest_framework import serializers
from .models import Trip
from activity_app.serializers import ActivitySerializer

class TripSerializer(serializers.ModelSerializer):
    
    activities=ActivitySerializer(many=True, read_only=True)
    class Meta:
        model = Trip
        fields = [
            "id",
            "user",
            "name",
            "location",
            "start_date",
            "end_date",
            "description",
            "activities"
        ]
    extra_kwargs={
        "user":{"read_only":True},
        # "activities":{"read_only":True}
    }