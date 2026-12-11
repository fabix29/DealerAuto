// All the HTTP requests are here; the components do not call fetch directly.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "dealerauto_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// AuthProvider registers here a log out function, for the 401 answers
let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Common function: sends JSON and throws an error if the response is not 2xx
async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    // The own API answers with { error: "..." }
    const body = await res.json().catch(() => ({}));
    // Expired or invalid token on a protected route: log out
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Server error: ${res.status}`);
  }
  // 204 No Content has no body
  return res.status === 204 ? null : res.json();
}

// Authentication (the fields of the body: nume, email, parola)
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

// Cars
export function fetchCars() {
  return request("/cars");
}

export function fetchCar(id) {
  return request(`/cars/${id}`);
}

export function createCar(car) {
  return request("/cars", { method: "POST", body: JSON.stringify(car) });
}

export function updateCar(id, changes) {
  return request(`/cars/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteCar(id) {
  return request(`/cars/${id}`, { method: "DELETE" });
}

export function fetchBodyTypes() {
  return request("/body-types");
}