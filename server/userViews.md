## Authentication Overview

- **Token authentication:** a token is a secret key in the database that stands for one user.
- **Get a token:** `Register` creates the user and token; `LogIn` fetches or creates it.
- **Use it:** the client sends the header `Authorization: Token <key>` on later requests.
- **Public views:** `Register` and `LogIn` use `AllowAny` and skip token checks.
- **Protected views:** `LogOut` and `Me` inherit the DRF defaults from `settings.py`:
  - `TokenAuthentication` reads the header and sets `request.user`.
  - `IsAuthenticated` rejects a missing or bad token with `401 Unauthorized`.
- **End it:** `LogOut` deletes the token, so that key stops working.

## User Views

All paths begin with `/api/v1/auth/`.

### Register (`POST register/`)

- **Access:** public. `authentication_classes=[]` also ignores any old token sent along.
- **Flow:**
  - `AdventurerSerializer` (the data translator and validator) checks `email` and `password`.
  - Bad data, such as an email already in use, returns `400`.
  - `create_user()` normalizes the email, hashes (scrambles one-way) the password and saves.
  - It then creates the user's token.
- **Response:** `201` with `email` and `token`, so the user can use protected views at once.
- **Odd behavior (will be fixed):**
  - `AUTH_PASSWORD_VALIDATORS` never run, so weak passwords are accepted.
  - `print(request.data)` can put the plaintext password in server logs.

### LogIn (`POST login/`)

- **Access:** public, since the user may not have a token yet.
- **Flow:**
  - `authenticate()` checks the email and password against the stored hash.
  - Wrong credentials or an inactive account return `401`.
  - `login()` starts a session (server-side login memory, tied to a cookie).
  - `Token.objects.get_or_create()` reuses the user's token or makes a new one.
- **Response:** the token plus the submitted data, minus the password.
- **Odd behavior (will be fixed):**
  - A missing `email` or `password` key crashes with `500` instead of `400`.
  - Success returns `201` and echoes any extra fields the client sent.
  - The session from `login()` is unused by token authentication.

### LogOut (`POST logout/`)

- **Access:** protected; the token identifies who is logging out.
- **Flow:**
  - `user.auth_token.delete()` removes the token from the database.
  - `logout()` clears any session sent with the request.
- **Response:** `204 No Content` (success with an empty body).
- **Effect:** each user has one token, so every device using it is logged out.

### Me (`me/`)

- **Access:** protected. It only works on `request.user`, so users reach only their own account.

#### GET (read)

- Loads the user by `id` and returns `email` and `token`.

#### PUT (full update)

- Requires both `email` and `password` (`partial=False`).

#### PATCH (partial update)

- Accepts only the fields being changed (`partial=True`).

#### Shared update behavior

- A new password is hashed with `set_password()` before saving.
- Success returns `200` with `email` and `token`; invalid data returns `400`.
- **Odd behavior (will be fixed):**
  - Changing the password keeps the same token, so a stolen token still works.
  - Password validators do not run here either.
  - PATCH prints the request data, so a plaintext password can reach logs.
  - PATCH also prints the response data, which puts the token in logs.
