-- Tables for restaurant project

CREATE TABLE
IF NOT EXISTS users
(
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR
(255) NOT NULL,
  email VARCHAR
(255) NOT NULL UNIQUE,
  password_hash VARCHAR
(255) NOT NULL,
  role ENUM
('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE
IF NOT EXISTS restaurants
(
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR
(255) NOT NULL,
  description TEXT,
  owner_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY
(owner_id) REFERENCES users
(id) ON
DELETE
SET NULL
) ENGINE=InnoDB;

CREATE TABLE
IF NOT EXISTS dishes
(
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL,
  name VARCHAR
(255) NOT NULL,
  description TEXT,
  price DECIMAL
(10,2) NOT NULL DEFAULT 0.00,
  available TINYINT
(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY
(restaurant_id) REFERENCES restaurants
(id) ON
DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE
IF NOT EXISTS orders
(
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  restaurant_id INT NOT NULL,
  items_json TEXT NOT NULL,
  total DECIMAL
(10,2) NOT NULL DEFAULT 0.00,
  status ENUM
('pending','confirmed','delivered','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY
(user_id) REFERENCES users
(id) ON
DELETE CASCADE,
  FOREIGN KEY (restaurant_id)
REFERENCES restaurants
(id) ON
DELETE CASCADE
) ENGINE=InnoDB;
