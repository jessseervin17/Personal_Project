## Live Deployment Link
https://outdoor-planner.duckdns.org

## Project Description and Purpose
Outdoor planner is an application for those who love to go outdoors, have can never find the time for planning.

With outdoor planner, the goal is to provide easy access to all the planning resources one would need to plan their next outdoor trip. On top of that, they can keep track of their planned trips on the same application where they plan it.

## External API's
The plan was to use Visual Crossing Weather API to search for weather, and Google Maps Places API to search for places.

Visual Crossing Weather allows weather results on specific dates at specific places (searched by postal code).

Google Maps Places API allows a simple text query to return a list of matching places. I like the Google Maps Places API because it makes it easier for users to search for places, all they have to do is enter their own description and their relative location.

As of now, I have not hooked these up to the frontend, but I do have them both working serverside.

## Running Project Locally
Project is run using docker compose:

For development environment:
  - cd into Personal_Project directory
  - run "docker compose -f compose.dev.yml up --build"
  - Type in http/https://localhost into your web browser, and see the app running.

## Environment Variables
There are some environment variables required for this application to run, you can see the required environment variables in the below template, or in the .env.example in the server directory.

Personal_Project/server/.env.example:
  - POSTGRES_DB=''
  - POSTGRES_USER=''
  - POSTGRES_PASSWORD=''
  - SECRET_KEY=''
  - DEBUG=''
  - ALLOWED_HOSTS=''
  - X-GOOG-API-KEY=''
  - X-GOOG-FIELDMASK=''
  - VISUAL-CROSSING-API-KEY=''
  - CONTEXT7_SECRET_KEY=''
  - REDIS_PASSWORD = ''
  - REDIS_USERNAME=''