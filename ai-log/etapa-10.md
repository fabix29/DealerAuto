# Stage 10: AI log

## Tools
- Claude (claude.ai chat)

## Conversations
- <share link> (stage 10: MariaDB with Docker, schema, queries with JOIN, editing on the detail page, README and verification table)

## Key requests

### 1. Database in Docker and the schema
- Asked: follow the stage 10 guide (PDF) for my car dealership app: run MariaDB in Docker and write the schema with three tables.
- Got: `docker-compose.yml` (MariaDB 11.4, the application user from `.env`, a volume for the data, `schema.sql` mounted to run at the first start, and a healthcheck), `.env.example`, a root `.gitignore` with `.env`, and `database/schema.sql` with `users`, `body_types` and `cars`: primary keys, foreign keys (`ON DELETE CASCADE` for the user, `ON DELETE SET NULL` for the body type), `BOOLEAN` for `sold`, `ENUM('gas','diesel','electric')` for `fuel`, and test data (five cars, one of them without body type, to show the `LEFT JOIN`).
- Changed or rejected: the guide's second table is called `categorii`; mine is `body_types`, because the "category" of my cars is the body type from my data model, and the route is `/body-types`. The cars from stage 9 are the starting data, with `body_type_id` instead of the text field `bodyType`. The names of the columns are in English, and the database is `dealerauto`.

### 2. Backend on the database
- Asked: replace the data in memory with queries to MariaDB, with a pool of connections and parameterized queries.
- Got: `db.js` (the pool), `server.js` (loads `.env`, checks the connection before starting), `routes/cars.js` rewritten (a `SELECT_CAR` query with `LEFT JOIN`, `mapCar` which turns 0/1 into false/true, every query with `?` and `user_id`, and the columns of the `PATCH` taken only from the fields validated by `validateCar`), `routes/body-types.js`, `validation.js` with `body_type_id`, and `app.js` where the foreign key error `ER_NO_REFERENCED_ROW_2` becomes a 400 with a clear message.
- Changed or rejected: the answer of `POST` and `PATCH` is read again from the database with the `JOIN`, so it always has the name of the body type. I tested `validation.js` with Node, including a title that contains `DROP TABLE`: it is accepted as plain text, and the database stores it as text because of the `?` parameters. I installed `mysql2` and `dotenv` in `backend/` with `npm install`, copied both `.env.example` files to `.env` and put the same values in them.

### 3. Editing from the interface
- Asked: reuse the form for adding and editing, show the body type in the list and move editing and deleting to the detail page.
- Got: `CarForm.jsx` rewritten (initial values, the `onSubmit` function, a select for the body type, a "Sold" checkbox only when editing), `CarCard.jsx` with the body type tag, `CarsPage.jsx` which asks for the cars and the body types in parallel with `Promise.all` and puts the new car at the start of the list, `CarDetailPage.jsx` rewritten (display mode and edit mode, `PATCH` on save, delete with confirmation and `navigate("/")`), `fetchBodyTypes` in `api.js`, and `tw.json` with the body type in `sample` and the route `body-types` in `categories`.
- Changed or rejected: the new test attributes follow the name of the column: `form-body_type_id` and `form-sold` for the form, `detail-edit` and `detail-delete` on the detail page. The detail page shows "No body type" for a car without one, and the date in the English format.

### 4. README and verification table
- Asked: update the README for stage 10, with the way to start the database, and prepare the verification table with the exact lines of code.
- Got: the "Stage 10: MariaDB and full CRUD" section, the new "How to run", the updated status list and a table with line ranges for `schema.sql`, `docker-compose.yml`, `routes/cars.js` and `CarDetailPage.jsx`.
- Changed or rejected: I will replace `<user>`, `<repo>` and `<commit>` with my own values after pushing, and publish the table in a separate commit.

## What I learned / what did not work
A database in a Docker container keeps the data in a volume, so the data survives when the server or the container restarts, and `docker compose down -v` resets it to the data from `schema.sql`. The script runs only on an empty volume, so a change in the schema needs a reset. Queries with `?` keep the data of the user out of the SQL text, which stops SQL injection; the only text put into a query is the name of the columns, and it comes from the fields checked by the validation, not from the client. A `LEFT JOIN` brings the name of the body type from the other table and keeps the cars that have none. There are two `.env` files with the same values, one for Docker and one for the backend, and the backend must start from `backend/` to find its own. MariaDB returns `BOOLEAN` as 0 or 1, so the server converts it before sending it to the frontend.