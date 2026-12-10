echo "COLLECTING STATIC FILES"

python manage.py collectstatic --noinput

echo "Making Migrations"

python manage.py makemigrations

echo "Migrating to DB"

python manage.py migrate

echo "STARTING SERVER"

gunicorn outdoor_planner_api.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 3 --reload