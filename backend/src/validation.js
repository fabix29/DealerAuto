// Server side validation: the data from the client is never trusted.
// The fixed values must be the same as in frontend/src/constants.js
// and in the ENUM of database/schema.sql.
export const FUELS = ["gas", "diesel", "electric"];
const TITLE_MAX = 100;

// partial = true for PATCH (only the fields that were sent are checked)
export function validateCar(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      errors.push("title is required");
    } else if (body.title.trim().length > TITLE_MAX) {
      errors.push(`title can have at most ${TITLE_MAX} characters`);
    } else {
      data.title = body.title.trim();
    }
  }

  if (!partial || body.fuel !== undefined) {
    const f = body.fuel ?? "gas";
    if (!FUELS.includes(f)) {
      errors.push(`fuel must be one of: ${FUELS.join(", ")}`);
    } else {
      data.fuel = f;
    }
  }

  if (body.sold !== undefined) {
    if (typeof body.sold !== "boolean") {
      errors.push("sold must be true or false");
    } else {
      data.sold = body.sold;
    }
  } else if (!partial) {
    data.sold = false;
  }

  // null or missing means no body type
  if (!partial || body.body_type_id !== undefined) {
    const b = body.body_type_id ?? null;
    if (b !== null && (!Number.isInteger(b) || b <= 0)) {
      errors.push("body_type_id must be a valid id or null");
    } else {
      data.body_type_id = b;
    }
  }

  return { errors, data };
}

// The ids from the address are text; only positive whole numbers are accepted
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}