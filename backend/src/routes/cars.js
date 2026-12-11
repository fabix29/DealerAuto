import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateCar } from "../validation.js";

const router = Router();

// Ownership rule: every query filters by req.user.id, that is by the id
// from the token, never by a user_id sent by the client.

// JOIN with body_types, so the answer also has the name of the body type
const SELECT_CAR = `
  SELECT c.id, c.title, c.sold, c.fuel, c.body_type_id,
         b.name AS body_type_name, c.created_at
  FROM cars c
  LEFT JOIN body_types b ON b.id = c.body_type_id
`;

// MariaDB returns BOOLEAN as 0 or 1
function mapCar(row) {
  return { ...row, sold: Boolean(row.sold) };
}

async function getCar(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_CAR} WHERE c.id = ? AND c.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapCar(rows[0]) : null;
}

// Validates :id and loads the car, or answers with 400 / 404
async function loadCar(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Invalid id" });
    return null;
  }
  const car = await getCar(id, req.user.id);
  if (!car) {
    res.status(404).json({ error: "The car does not exist" });
    return null;
  }
  return car;
}

// GET /cars
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_CAR} WHERE c.user_id = ? ORDER BY c.sold ASC, c.created_at DESC, c.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapCar));
});

// GET /cars/:id
router.get("/:id", async (req, res) => {
  const car = await loadCar(req, res);
  if (car) res.json(car);
});

// POST /cars
router.post("/", async (req, res) => {
  const { errors, data } = validateCar(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }

  // The question marks keep the data out of the SQL text: no SQL injection
  const [result] = await pool.query(
    `INSERT INTO cars (user_id, body_type_id, title, sold, fuel)
     VALUES (?, ?, ?, ?, ?)`,
    [req.user.id, data.body_type_id, data.title, data.sold, data.fuel]
  );
  res.status(201).json(await getCar(result.insertId, req.user.id));
});

// PATCH /cars/:id (partial update)
router.patch("/:id", async (req, res) => {
  const car = await loadCar(req, res);
  if (!car) return;

  const { errors, data } = validateCar(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }

  const columns = Object.keys(data); // only the fields accepted by validateCar
  if (columns.length === 0) {
    return res.status(400).json({ error: "Nothing to update" });
  }

  const set = columns.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE cars SET ${set} WHERE id = ? AND user_id = ?`,
    [...columns.map((col) => data[col]), car.id, req.user.id]
  );
  res.json(await getCar(car.id, req.user.id));
});

// DELETE /cars/:id
router.delete("/:id", async (req, res) => {
  const car = await loadCar(req, res);
  if (!car) return;
  await pool.query("DELETE FROM cars WHERE id = ? AND user_id = ?", [
    car.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;