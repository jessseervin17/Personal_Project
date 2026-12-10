echo "Migrating to DB"

python manage.py migrate

echo "STARTING SERVER"

exec gunicorn outdoor_planner_api.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 2