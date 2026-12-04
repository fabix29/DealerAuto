import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /body-types (the shared list, used by the select of the form)
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT id, name FROM body_types ORDER BY name");
  res.json(rows);
});

export default router;