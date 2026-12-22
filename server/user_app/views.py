from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status as s
from .serializers import AdventurerSerializer
# from .models import Adventurer
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate, login, logout
from .models import Token, Adventurer

# Create your views here.
class Register(APIView):
    authentication_classes=[]
    permission_classes=[AllowAny]
    def post(self, request):
        print(request.data)
        serializer=AdventurerSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            serializer.data,
            status=s.HTTP_201_CREATED
        )
    
    
class LogIn(APIView):
    authentication_classes=[]
    permission_classes=[AllowAny]
    def post(self, request):
        client_data=request.data.copy()
        email=client_data['email']
        password=client_data['password']
        user=authenticate(email=email, password=password)
        if not user:
            return Response(
                {"detail":"Invalid Credentials!"},
                status=s.HTTP_401_UNAUTHORIZED
            )
        login(request, user)
        token=Token.objects.get_or_create(user=user)
        client_data["token"]=request.user.auth_token.key
        del client_data["password"]
        # data=AdventurerSerializer(client_data)
        return Response(
            client_data,
            status=s.HTTP_201_CREATED
        )
    
class LogOut(APIView):
    def post(self, request):
        user=request.user
        user.auth_token.delete()
        logout(request)
        return Response(
            status=s.HTTP_204_NO_CONTENT
        )
    
class Me(APIView):
    def get(self, request):
        user=request.user
        user_data = Adventurer.objects.get(id=user.id)
        ser=AdventurerSerializer(user_data)
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
        
    def put(self, request):
        client_data = request.data
        ser = AdventurerSerializer(request.user, data=client_data, partial=False)
        ser.is_valid(raise_exception=True)
        ser.save()
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
    
    def patch(self, request):
        print("START", request.data)
        ser = AdventurerSerializer(request.user, data=request.data, partial=True)
        print("SERIALIZED PARTLY")
        ser.is_valid(raise_exception=True)
        print("VALIDATED")
        ser.save()
        print("SAVED", ser.data)
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )