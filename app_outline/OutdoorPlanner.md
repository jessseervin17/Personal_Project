## What is it?
Outdoor planner is an application for outdoor enthusiasts to easily plan and keep track of their outdoor trips.

## Problem I'm Solving?
Its easy to love the outdoors, but planning outdoor trips is difficult with all the steps, outdoor planner solves this problem by putting all your planning tools in one place. On top of that, it provides an easy way to keep track of your planned outdoor activities.

## Who are my users?
Outdoor enthusiasts who need an easy way to keep track of their planned outdoor trips and activities.

## User goals?
Easily track outdoor trips they want to do, search for places to do these outdoor trips, and search for weather at these places. Being able to create, edit, delete, and view their trips and those trips activites.

## What info do they need?
Users need information what places are good for the outdoor trips they want to take, they also need information on the weather on the dates they want to go these places. This information will be provided to users using a Places API and Weather API.

## What actions can they perform?
**Planning trips**
Users have the ability to create outdoor trips and see the trips they have planned. Users will be able to edit, delete, and view these trips.

**Search information for planning a trip**
Users will have access to live information on places good for outdoor activities, and weather for the dates they want to go to those places.

**Planning trip activities**
Users will be able to create activities for each trip, each activity can have a list of equipment needed for it.

## What pages are required?
**Home Page**
A home page displaying the users currently planned trips.

**Search Page**
A page where users can search for places, and weather information for specific places on a specific date.

**Login and Register Pages**
Pages where users can register and login to outdoor planner.

## What data must be collected?
Users will be authenticated with their email and password. Token authentication will be used. Information will be needed on trips location, name, descriptions, and activity list. Each activity will have a name, description, and equipment.

## What permissions exist?
Users must be authenticated via token authentication to use outdoor planner. Users can access the login and register page without authentication. 

Users will have CRUD capabilities on their own trips and activities. Users will not have these capabilities on others trips and activities.