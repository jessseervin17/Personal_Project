from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status as s
from .serializers import TripSerializer
from .models import Trip
from rest_framework.permissions import AllowAny
from activity_app.models import Activity
from activity_app.serializers import ActivitySerializer
from django.shortcuts import get_object_or_404
# from django.utils.decorators import method_decorator
# from django.views.decorators.cache import cache_page
from django.core.cache import cache

# Create your views here.

class AllTrips(APIView):
    def post(self, request):
        trip_data=request.data.copy()
        trip_data["user"]=request.user.id
        print(trip_data)
        ser=TripSerializer(data=trip_data)
        ser.is_valid(raise_exception=True)
        ser.save()
        return Response(
            ser.data,
            status=s.HTTP_201_CREATED
        )
        
    # @method_decorator(cache_page(60*15))
    def get(self, request):
        # if cache.get("trips"):
        #     user_trips = cache.get("trips")
        #     return Response(
        #         user_trips,
        #         status=s.HTTP_200_OK
        #     )
        trips=Trip.objects.filter(user=request.user.id)
        # cache.set("trips", trips, timeout=300)
        ser=TripSerializer(trips, many=True)
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
        
    
class ATrip(APIView):
    def get(self, request, trip_id):
        have_trip = cache.get(f"trip_{trip_id}")
        if have_trip:
            # print("CACHED TRIP", have_trip)
            ser=TripSerializer(have_trip)
            # print("SERIALIZED", ser.data)
            return Response(
                ser.data,
                status=s.HTTP_200_OK
            )
        trip = Trip.objects.filter(user=request.user.id)
        the_trip=get_object_or_404(trip, id=trip_id)
        cache.set(f"trip_{trip_id}", the_trip, timeout=300)
        # print(the_trip, flush=True)
        ser=TripSerializer(the_trip)
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
            
    def put(self, request, trip_id):
        # print("HERE!")
        user_trips=Trip.objects.filter(user=request.user.id)
        # print("NOW HERE!")
        trip=get_object_or_404(user_trips, id=trip_id)
        # print("OVER HERE!")
        trip_data=request.data.copy()
        # print("I'M HERE!")
        trip_data["user"]=request.user.id
        # print("HERE SUCKER!")
        ser=TripSerializer(trip, data=trip_data, partial=False)
        # print("SERIALIZING")
        ser.is_valid(raise_exception=True)
        # print("LOOKS VALID")
        ser.save()
        # print("SAVED AND RETURNING!")
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
    
    def patch(self, request, trip_id):
        print("MADE IT")
        user_trips=Trip.objects.filter(user=request.user.id)
        print("FOUND TRIP")
        trip=get_object_or_404(user_trips, id=trip_id)
        print("FOUND TRIP IN OBJECT")
        trip_data=request.data
        print("GRABBING DATA")
        ser=TripSerializer(trip, data=trip_data, partial=True)
        print("SERIALIZING")
        ser.is_valid(raise_exception=True)
        print("VALIDATED")
        ser.save()
        print("SAVED AND RETURNING")
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
    
    def delete(self, request, trip_id):
        user_trips=Trip.objects.filter(user=request.user.id)
        trip=get_object_or_404(user_trips, id=trip_id)
        trip.delete()
        return Response(
            status=s.HTTP_204_NO_CONTENT
        )
    
class ATripsActivities(APIView):
    
    
    def post(self, request, trip_id):
        activity_data=request.data.copy()
        activity_data["trip"]=trip_id
        ser=ActivitySerializer(data=activity_data)
        ser.is_valid(raise_exception=True)
        ser.save()
        return Response(
            ser.data,
            status=s.HTTP_201_CREATED
        )
        
        
    def get(self, request, trip_id):
        users_trips=Trip.objects.filter(user=request.user.id)
        get_object_or_404(users_trips, id=trip_id)
        activities=Activity.objects.all()
        user_activities=activities.filter(trip=trip_id)
        ser=ActivitySerializer(user_activities, many=True)
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
        
class AnActivity(APIView):
    def get(self, request, trip_id, activity_id):
        user_trips=Trip.objects.filter(user=request.user.id)
        get_object_or_404(user_trips, id=trip_id)
        activity=Activity.objects.filter(trip=trip_id)
        the_activity=get_object_or_404(activity, id=activity_id)
        ser=ActivitySerializer(the_activity)
        return Response(
            ser.data,
            status=s.HTTP_200_OK
        )
    
    def put(self, request, trip_id, activity_id):
            trip=Trip.objects.filter(user=request.user.id)
            get_object_or_404(trip, id=trip_id)
            activity=get_object_or_404(Activity, id=activity_id)
            activity_data=request.data.copy()
            activity_data["trip"]=trip_id
            ser=ActivitySerializer(activity, activity_data, partial=False)
            ser.is_valid(raise_exception=True)
            ser.save()
            return Response(
                ser.data,
                status=s.HTTP_200_OK
            )
        
    def patch(self, request, trip_id, activity_id):
            trip=Trip.objects.filter(user=request.user.id)
            get_object_or_404(trip, id=trip_id)
            activity=get_object_or_404(Activity, id=activity_id)
            ser=ActivitySerializer(activity, request.data, partial=True)
            ser.is_valid(raise_exception=True)
            ser.save()
            return Response(
                ser.data,
                status=s.HTTP_200_OK
            )
        
    def delete(self, request, trip_id, activity_id):
            trips=Trip.objects.filter(user=request.user.id)
            get_object_or_404(trips, id=trip_id)
            activity=get_object_or_404(Activity, id=activity_id)
            activity.delete()
            return Response(
                status=s.HTTP_204_NO_CONTENT
            )