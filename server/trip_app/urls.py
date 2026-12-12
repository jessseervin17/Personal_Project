from django.urls import path
from .views import AllTrips, ATrip, ATripsActivities, AnActivity

urlpatterns=[
    path('', AllTrips.as_view()),
    path('<int:trip_id>/', ATrip.as_view()),
    path('<int:trip_id>/activities/', ATripsActivities.as_view()),
    path('<int:trip_id>/activities/<int:activity_id>/', AnActivity.as_view())
]