import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CarForm from "../components/CarForm.jsx";
import { deleteCar, fetchBodyTypes, fetchCar, updateCar } from "../api.js";
import { FUEL_LABELS } from "../constants.js";
import styles from "./CarDetailPage.module.css";

export default function CarDetailPage() {
  const { id } = useParams(); // text from the URL, for example "3"
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [bodyTypes, setBodyTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);

  // Runs again if the id in the address changes
  useEffect(() => {
    let ignore = false;

    Promise.all([fetchCar(id), fetchBodyTypes()])
      .then(([carData, bodyTypesData]) => {
        if (!ignore) {
          setCar(carData);
          setBodyTypes(bodyTypesData);
          setError(null); // an error from a previous id is no longer valid
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // "Update" from CRUD
  async function handleSave(changes) {
    const updated = await updateCar(car.id, changes);
    setCar(updated);
    setEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${car.title}"?`)) return;
    try {
      await deleteCar(car.id);
      navigate("/"); // back to the list, the page of the car is gone
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Loading...
      </p>
    );
  }

  if (error && !car) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          The car could not be loaded: {error}
        </p>
        <p>
          <Link to="/">Back to the list</Link>
        </p>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Back to the list
      </Link>

      {editing ? (
        <>
          <h2>Edit car</h2>
          <CarForm
            bodyTypes={bodyTypes}
            initial={car}
            onSubmit={handleSave}
            submitLabel="Save"
            resetAfterSave={false}
            showStatus
          />
          <button className={styles.cancel} onClick={() => setEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <h2
            className={car.sold ? styles.done : undefined}
            data-testid="detail-title"
          >
            {car.title}
          </h2>
          <dl className={styles.fields}>
            <dt>Fuel</dt>
            <dd>
              <span className={`badge badge-${car.fuel}`}>
                {FUEL_LABELS[car.fuel]}
              </span>
            </dd>
            <dt>Body type</dt>
            <dd>{car.body_type_name ?? "No body type"}</dd>
            <dt>Status</dt>
            <dd>{car.sold ? "Sold" : "Available"}</dd>
            <dt>Added on</dt>
            <dd>{new Date(car.created_at).toLocaleString("en-GB")}</dd>
          </dl>
          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}
          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditing(true)}
              data-testid="detail-edit"
            >
              Edit
            </button>
            <button
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </section>
  );
}