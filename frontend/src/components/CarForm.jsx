import { useState } from "react";
import { FUELS } from "../constants.js";
import styles from "./CarForm.module.css";

const TITLE_MAX = 100;
const EMPTY = { title: "", fuel: "gas", body_type_id: null, sold: false };

// Used for adding (the list page) and for editing (the detail page).
export default function CarForm({
  bodyTypes = [],
  initial = EMPTY,
  onSubmit,
  submitLabel = "Add",
  resetAfterSave = true,
  showStatus = false,
}) {
  const [title, setTitle] = useState(initial.title);
  const [fuel, setFuel] = useState(initial.fuel);
  const [bodyTypeId, setBodyTypeId] = useState(initial.body_type_id);
  const [sold, setSold] = useState(initial.sold);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  function validate() {
    const t = title.trim();
    if (t === "") return "The title is required.";
    if (t.length > TITLE_MAX) {
      return `The title can have at most ${TITLE_MAX} characters.`;
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setSending(true);
    try {
      await onSubmit({
        title: title.trim(),
        fuel,
        body_type_id: bodyTypeId,
        sold,
      });
      if (resetAfterSave) {
        setTitle(EMPTY.title);
        setFuel(EMPTY.fuel);
        setBodyTypeId(EMPTY.body_type_id);
        setSold(EMPTY.sold);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label>
        Car name
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Dacia Logan 2020"
          maxLength={TITLE_MAX}
          aria-invalid={Boolean(error)}
          data-testid="form-title"
        />
      </label>
      <label>
        Fuel
        <select
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          data-testid="form-fuel"
        >
          {FUELS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Body type
        {/* the values of a select are text; they are converted back to a number or null */}
        <select
          value={bodyTypeId ?? ""}
          onChange={(e) =>
            setBodyTypeId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-body_type_id"
        >
          <option value="">No body type</option>
          {bodyTypes.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </label>
      {showStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={sold}
            onChange={(e) => setSold(e.target.checked)}
            data-testid="form-sold"
          />
          Sold
        </label>
      )}
      {error && (
        <p className="error" data-testid="form-error">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="btn"
        disabled={sending}
        data-testid="form-submit"
      >
        {sending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}