-- MySQL-compatible SQL with the same 10 providers as the backend
CREATE TABLE providers (
  id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  city VARCHAR(50) NOT NULL,
  description VARCHAR(255) NOT NULL
);

INSERT INTO providers (id, name, category, city, description) VALUES
  (1, 'Sharma Electricals', 'Electrician', 'Ahmedabad', 'Home wiring, switchboard repair and fan installation.'),
  (2, 'BrightLine Power Works', 'Electrician', 'Surat', 'Lighting setup and electrical fault checks.'),
  (3, 'FlowFix Plumbing', 'Plumber', 'Vadodara', 'Leak repair, tap fitting and drain cleaning.'),
  (4, 'Patel Pipe Care', 'Plumber', 'Ahmedabad', 'Bathroom fittings and water tank connections.'),
  (5, 'FreshNest Cleaning', 'Cleaning', 'Surat', 'Deep cleaning for homes and small offices.'),
  (6, 'SparkleHome Services', 'Cleaning', 'Rajkot', 'Kitchen, sofa and bathroom cleaning.'),
  (7, 'CoolAir Care', 'AC Repair', 'Ahmedabad', 'AC servicing, gas refill and installation.'),
  (8, 'Frost Point AC', 'AC Repair', 'Vadodara', 'Cooling problems and seasonal AC maintenance.'),
  (9, 'WoodCraft Carpentry', 'Carpenter', 'Rajkot', 'Custom shelves, doors and furniture repair.'),
  (10, 'Mistry Wood Works', 'Carpenter', 'Surat', 'Modular furniture assembly and fitting.');

-- Count providers in each city: GROUP BY makes one group per city,
-- COUNT(*) counts the rows in that group.
SELECT city, COUNT(*) AS total_providers
FROM providers
GROUP BY city;

-- Expected output (row order may differ):
-- Ahmedabad 3
-- Surat     3
-- Vadodara  2
-- Rajkot    2
