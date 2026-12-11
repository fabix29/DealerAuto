# Stage 11: AI log

## Tools
- Claude (claude.ai chat)

## Conversations
- <share link> (stage 11: bcrypt, JWT, protected routes, ownership rule, login and register pages, README and verification table)

## Key requests

### 1. Accounts, hashed passwords and tokens on the server
- Asked: follow the stage 11 guide (PDF) for my car dealership app: register, login with hashed passwords and JWT, protected routes, and every car belonging to the user who created it.
- Got: `routes/auth.js` (`/auth/register` with validation and `409` for a repeated email, `/auth/login` with the same `401` message for a wrong password and for an unknown email, and `/auth/me`), `middleware/auth.js` (`requireAuth`, which reads `Authorization: Bearer <token>`, checks the signature and puts the id in `req.user`), `app.js` with `/cars` behind `requireAuth`, `server.js` which refuses to start without a `JWT_SECRET` of at least 32 characters, and `routes/cars.js` where the demo user constant was replaced by `req.user.id` in all the queries.
- Changed or rejected: the fields of the body of `register` and `login` stay `nume`, `email` and `parola`, as the guide asks for every theme, and the columns of the table `users` are `nume`, `email` and `parola_hash`, like in the guide (in stage 10 I had named them `name` and `password_hash`, so I changed them back). The messages of the server are in English. I tested the middleware with real Express and `jsonwebtoken`: no header, a header that is not Bearer, a garbage token, a token signed with another secret and an expired token all give 401, and a valid token gives the id of the user. I also checked that the hash from the guide is the bcrypt hash of `parola123`. I installed `bcryptjs` and `jsonwebtoken` in `backend/`, generated my own `JWT_SECRET` and put it in `backend/.env`, and reset the database with `docker compose down -v` and `docker compose up -d`.

### 2. Demo data
- Asked: two demo users with different cars, to show that the data is separated.
- Got: in `schema.sql`, two users (`ana@dealerauto.local` and `bogdan@dealerauto.local`) with the password `parola123` as a bcrypt hash, three cars for the first user and two for the second one.
- Changed or rejected: the cars of the second user are the Skoda Octavia (without body type) and the Renault Clio, so the first user cannot open car 4 (it gives 404) and each of them sees a different list.

### 3. Login, register and private pages in React
- Asked: the authentication in the interface: context, private routes, login and register pages, and the name and the log out button in the header.
- Got: `api.js` which saves the token in `localStorage`, sends it in every request and logs the user out on a 401 from a protected route; `AuthContext.jsx` (user, `login`, `register`, `logout`, and a check of the saved token with `/auth/me` at start); `ProtectedRoute.jsx` (redirects to `/login` and remembers the requested page); `LoginPage.jsx` and `RegisterPage.jsx`; `App.jsx` with public and private routes; `Layout.jsx` with the name of the user and the log out button. The test attributes are `login-email`, `login-password`, `login-submit`, `login-error` and `logout`.
- Changed or rejected: I kept the theme button in the header, and the colors of the new buttons are variables, so the dark and the light theme still work. The home page `/` and the page of a car are private, and `/about` is public.

### 4. README and verification table
- Asked: update the README for stage 11, with the demo accounts and the way to generate the secret, and prepare the verification table with the exact lines of code.
- Got: the "Stage 11: authentication" section, the new "How to run", the updated status list and a table with line ranges for `auth.js`, `app.js`, `middleware/auth.js`, `routes/cars.js` and `AuthContext.jsx`.
- Changed or rejected: I will replace `<user>`, `<repo>` and `<commit>` with my own values after pushing, and publish the table in a separate commit.

## What I learned / what did not work
A password is never saved as text: bcrypt makes a hash with a random salt, and at login the server compares the password with the hash and does not decrypt anything. A JWT is signed with the secret of the server, so anyone can read it but nobody can change it, and for this reason the id of the user is taken only from the token and never from the body or from the address of the request. Every query has `AND user_id = ?` with `req.user.id`, so a user who asks for the car of another user gets 404, as if it did not exist, and not 403. The security is on the server: the private routes in React only hide the pages, and the server must still refuse the requests without a valid token. The token in `localStorage` is simple but not the safest place, because any script from the page can read it. The database must be reset with `docker compose down -v` when the schema changes, because the script runs only on an empty volume.