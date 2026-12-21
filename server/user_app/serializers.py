from rest_framework import serializers
from .models import Adventurer

class AdventurerSerializer(serializers.ModelSerializer):
    
    token = serializers.SerializerMethodField()
    
    class Meta:
        model = Adventurer
        fields=[
            "email",
            "password",
            "token"
        ]
        
        extra_kwargs={
            "token":{"read_only":True},
            "password":{"write_only":True}
        }
        
    def get_token(self, adventurer):
        return adventurer.auth_token.key
    
    def create(self, validated_data):
        return Adventurer.objects.create_user(**validated_data)
    
    def update(self, adventurer, validated_data):
        password=validated_data.pop("password", None)
        if password:
            adventurer.set_password(password)
        return super().update(adventurer, validated_data)