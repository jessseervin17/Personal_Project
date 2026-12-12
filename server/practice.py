from user_app.models import Adventurer
from trip_app.models import Trip
from activity_app.models import Activity
from user_app.serializers import AdventurerSerializer
from trip_app.serializers import TripSerializer
from activity_app.serializers import ActivitySerializer

me_data={
    "email":"ghostman@yahoo.net", 
    "password":"password"
}
me_ser=AdventurerSerializer(data=me_data)
me_ser.is_valid(raise_exception=True)
me_ser.save()
mt_rainier_data={
    "user":2, 
    "name":"Mount Rainier Hike", 
    "location":"Ohanapecosh", 
    "date":"12/02/2026", 
    "description":"Hike some of the wonderland trail."
}
mt_rainier_ser=TripSerializer(data=mt_rainier_data)
mt_rainier_ser.is_valid(raise_exception=True)
mt_rainier_ser.save()

