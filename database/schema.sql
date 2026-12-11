-- DealerAuto schema, Stage 11 (users with hashed passwords)
-- Runs automatically at the first start of the MariaDB container
-- (mounted in /docker-entrypoint-initdb.d by docker-compose.yml)

-- Without this line, the diacritics can be saved wrongly
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS dealerauto
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE dealerauto;

DROP TABLE IF EXISTS cars;
DROP TABLE IF EXISTS body_types;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE body_types (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE cars (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  body_type_id INT UNSIGNED NULL,
  title VARCHAR(100) NOT NULL,
  sold BOOLEAN NOT NULL DEFAULT FALSE,
  fuel ENUM('gas', 'diesel', 'electric') NOT NULL DEFAULT 'gas',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cars_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_cars_body_type
    FOREIGN KEY (body_type_id) REFERENCES body_types (id) ON DELETE SET NULL,
  INDEX idx_cars_user (user_id)
);

-- Initial data
INSERT INTO body_types (name) VALUES ('SUV'), ('Sedan'), ('Hatchback');

-- Demo users, the password for both is: parola123 (bcrypt hash, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@dealerauto.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@dealerauto.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

-- Different cars for every user, so the separation of the data can be seen
INSERT INTO cars (user_id, body_type_id, title, sold, fuel) VALUES
  (1, 1, 'Dacia Duster 2021', FALSE, 'diesel'),
  (1, 3, 'Volkswagen Golf 2019', TRUE, 'gas'),
  (1, 2, 'Tesla Model 3 2022', FALSE, 'electric'),
  (2, NULL, 'Skoda Octavia 2020', FALSE, 'diesel'),
  (2, 3, 'Renault Clio 2018', TRUE, 'gas');