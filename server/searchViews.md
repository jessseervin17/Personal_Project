## Search Overview

All paths begin with `/api/v1/search/`. The code is in `search_app/views.py`.

- **Go-between:** the client calls our backend, and the backend calls the outside service.
- **Libraries:** DRF `APIView` handles the request; `requests` calls the external API.
- **Protected views:** both require the header `Authorization: Token <key>`.
  - Neither view sets its own rules, so both use the DRF defaults in `settings.py`.
  - `TokenAuthentication` and `IsAuthenticated` reject a missing or bad token with `401`.

## API Key Security

Care was taken to keep the API keys in a `.env` file instead of writing them into the code.

- **Loading:** `load_dotenv("./.env")` in `settings.py` loads the values as environment variables.
- **Reading:** the views fetch them with `os.environ.get(...)` when building a request.
- **Git:** `.env` is listed in `.gitignore`, so the real keys stay out of the repository.
- **Template:** `.env.example` lists the variable names with empty values.
- **Client:** the backend adds the keys itself, so the browser never needs them.

## SearchPlaces (`POST places/`)

Finds places for an outdoor activity using the Google Places API.

### Request

- The body must be in Google's format, such as `{"textQuery": "kayaking near Austin, TX"}`.

### Flow

1. DRF checks the token, then runs the `post` method.
2. The view targets Google's `places:searchText` URL.
3. It builds three headers:
   - `Content-Type`: says the body is JSON.
   - `X-Goog-Api-Key`: the secret key that identifies our app to Google.
   - `X-Goog-FieldMask`: tells Google which fields to send back, also read from `.env`.
4. `requests.post()` forwards `request.data` unchanged as JSON.
5. `response.json()` turns Google's reply into Python data.
6. DRF sends that data to the client with status `201`.

## SearchWeather (`GET weather/`)

Looks up weather for a place and date range using the Visual Crossing API.

### Request

The view reads these from the request body:

- `location`: the place to check, such as a postal code.
- `start_date`: the first day, written as `YYYY-MM-DD`.
- `end_date`: optional last day.

### Flow

1. DRF checks the token, then runs the `get` method.
2. `request.data.copy()` makes a copy of the body that can be safely changed.
3. If `end_date` is missing or empty, it is set to `start_date`, giving a one-day search.
4. The view builds the Visual Crossing timeline URL:
   - `location`, `start_date` and `end_date` go in the path.
   - The API key goes in the query string (`?key=`).
5. `requests.get(url)` sends the request and waits for the reply.
6. The reply's JSON is returned to the client with status `200`.

## Current Limitations

These are being looked into, along with the configuration of the search page.

- **Upstream status codes:** neither view checks whether Google or Visual Crossing reported an error.
  - A JSON error reply is passed along as `201` or `200`, so it looks like success.
- **No timeout:** a slow external service can leave the request waiting.
- **No input validation:** dates, location and the Places body are not checked before the call.
- **Weather errors:** any exception returns `{"detail":"error"}` with status `200`.
  - This includes a missing `location` or `start_date`.
- **Places errors:** an exception returns no response, which results in a `500`.
- **Body on a GET:** `SearchWeather` reads a body, which some clients and proxies drop.
