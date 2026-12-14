from django.urls import path
from .views import SearchPlaces, SearchWeather

urlpatterns=[
    # path('<int:postal_code>/<int:start_date>-<int:end_date>/', SearchWeather.as_view()),
    path('places/', SearchPlaces.as_view()),
    path('weather/', SearchWeather.as_view())
]