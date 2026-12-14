## What is it?
Outdoor planner is an application for outdoor enthusiasts to easily plan and keep track of their outdoor trips.

## Problem I'm Solving?
Its easy to love the outdoors, but planning outdoor trips is difficult with all the steps, outdoor planner solves this problem by putting all your planning tools in one place. Outdoor planner will allow users to track their planned outdoor trips as well as search for places to do an outdoor activity, along with searching for weather in that area.

## Who are my users?
Outdoor enthusiasts who need an easy way to keep track of their planned outdoor trips and activities.

## User goals?
Easily track outdoor trips they want to do, search for places to do these outdoor trips, and search for weather at these places on the dates they want to go there. Being able to create, edit, delete, and view their trips and those trips activites.

## What info do they need?
Users need information on what places are good for the outdoor trips they want to take, they also need information on the weather on the dates they want to go these places. This information will be provided to users using a Google Maps Places API and Visual Crossing Weather API.

## What actions can they perform?

**Navigation Bar**
There will be a navigation bar displayed on top of every page, except for the login and register pages.

The navbar will have options for going to the homepage, search page, add a trip page, and then a logout option displaying the users email above a logout button.

**Planning trips**
Users have the ability to create outdoor trips and see the trips they have planned. Users will be able to edit, delete, and view these trips. A users current trips will be displayed on the homepage via a scrollable bar, each trip will have a view button where a user can view the trip on its own page.

There will be a "Create Trip" button on the homepage, allowing users to create a trip on a trip creation page. Once created, this trip will be saved to the database and viewable on the homepage.

**Search information for planning a trip**
Users will have access to live information on places good for outdoor activities, and weather for the dates they want to go to those places. Users will have 1 search page that handles both options of searching for weather and places. 

The intended search workflow is, users will search for places with a description of the place and the outdoor activity, along with their relative location.

Once users get the response for places to do the outdoor activity, the page displaying each place will have the option to save the place name and postal code on the search page. This will not get saved to the database, it is only for reference when the user searches for weather.

The user can then select the search weather option, and use the postal codes put on the search page (referenced by the place name) to search for weather at those places. Users will also be required to provide the date or dates that they plan to go to the place.

**Planning trip activities**
Users will be able to create activities for each trip, each activity can have a list of equipment needed for it. Users can add activties on a create trip or update trip page. Users can update, read, and delete activties from an activity page. This activity page is accessed using a view button on the activity, on a trips update page.

## What pages are required?
**Home Page**
A home page displaying the users currently planned trips as a scrollable bar near the bottom. A title displaying "My Trips" will be above and centered over this scrollable bar. The option to add a trip will be on the top right corner of the home page. A button to go to the search page will be next to the "add a trip" button.

**Search Page**
A page where users can search for places, and weather information for specific places on a specific date. A button to go to the search page will be on the home page.

Users will have the option to search for places and weather. There search input fields will depend on whether a user selects the search places or search weather option.

**Login and Register Pages**
Pages where users can register and login to outdoor planner.

## What data must be collected?
Users will be authenticated with their email and password. Token authentication will be used, registering and logging in will not require authentication, all other options will. Information will be needed on trips location, name, descriptions, and activity list. Each activity will have a name, description, and equipment.

## What permissions exist?
Users must be authenticated via token authentication to use outdoor planner. Users can access the login and register page without authentication. 

Users will have CRUD capabilities on their own trips and activities. Users will not have these capabilities on others trips and activities.