from django.shortcuts import render
import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status as s
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from dotenv import load_dotenv
import os

# Create your views here.
class SearchPlaces(APIView):
    def post(self, request):
        try:
            url="https://places.googleapis.com/v1/places:searchText"
            headers={
                "Content-Type": "application/json",
                "X-Goog-FieldMask": os.environ.get("X-GOOG-FIELDMASK"),
                "X-Goog-Api-Key":os.environ.get("X-GOOG-API-KEY")
            }
            response=requests.post(url=url, headers=headers, json=request.data)
            return Response(
                response.json(),
                status=s.HTTP_201_CREATED
            )
        except Exception as e:
            print(e)

class SearchWeather(APIView):
    
    def get(self, request):
        try:
            data=request.data.copy()

            if not data.get("end_date"):
                data["end_date"]=data["start_date"]
                # url= f"https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{data["location"]}/{data["date1"]}/?key={os.environ.get("VISUAL-CROSSING-API-KEY")}"
        
            url = f"https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{data["location"]}/{data["start_date"]}/{data["end_date"]}/?key={os.environ.get("VISUAL-CROSSING-API-KEY")}"
            
            response=requests.get(url)
        
            return Response(
                response.json(),
                status=s.HTTP_200_OK
            )
        except Exception as e:
            print(e)
            return Response(
                {"detail":"error"}
            )