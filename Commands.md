sql in postgresql


CREATE TABLE tickets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  subject VARCHAR(200),
  cost NUMERIC,
  due_date DATE
);

CREATE TABLE pipeline (
  id SERIAL PRIMARY KEY,
  status VARCHAR(50),
  count INT
);

CREATE TABLE quotes (
  id SERIAL PRIMARY KEY,
  country VARCHAR(100),
  quote_amount NUMERIC
);


create a dumy data's 


INSERT INTO tickets (name, email, subject, cost, due_date) VALUES
('Arun', 'arun1@gmail.com', 'Login Issue', 1200, '2026-06-25'),
('Bala', 'bala2@gmail.com', 'Payment Failed', 800, '2026-06-26'),
('Charan', 'charan3@gmail.com', 'UI Bug', 500, '2026-06-27'),
('Dinesh', 'dinesh4@gmail.com', 'API Error', 1500, '2026-06-28'),
('Eshwar', 'eshwar5@gmail.com', 'Crash Issue', 2000, '2026-06-29'),
('Fazil', 'fazil6@gmail.com', 'Slow App', 900, '2026-06-30'),
('Gokul', 'gokul7@gmail.com', 'Feature Request', 400, '2026-07-01'),
('Hari', 'hari8@gmail.com', 'Database Issue', 1100, '2026-07-02'),
('Irfan', 'irfan9@gmail.com', 'Sync Problem', 1300, '2026-07-03'),
('John', 'john10@gmail.com', 'Login Delay', 600, '2026-07-04'),
('Kiran', 'kiran11@gmail.com', 'Crash Fix', 1700, '2026-07-05'),
('Lokesh', 'lokesh12@gmail.com', 'UI Fix', 700, '2026-07-06'),
('Mani', 'mani13@gmail.com', 'Server Issue', 2100, '2026-07-07'),
('Naveen', 'naveen14@gmail.com', 'Bug Report', 500, '2026-07-08'),
('Om', 'om15@gmail.com', 'Payment Issue', 900, '2026-07-09'),
('Pranav', 'pranav16@gmail.com', 'Crash Fix', 1600, '2026-07-10'),
('Ravi', 'ravi17@gmail.com', 'Feature Add', 300, '2026-07-11'),
('Suresh', 'suresh18@gmail.com', 'API Delay', 1400, '2026-07-12'),
('Tamil', 'tamil19@gmail.com', 'Database Lag', 1800, '2026-07-13'),
('Vijay', 'vijay20@gmail.com', 'UI Crash', 1000, '2026-07-14');

INSERT INTO pipeline (status, count) VALUES
('Received', 120),
('Processed', 95),
('Received', 80),
('Processed', 110),
('Received', 60),
('Processed', 70),
('Received', 150),
('Processed', 130),
('Received', 40),
('Processed', 55),
('Received', 200),
('Processed', 180),
('Received', 75),
('Processed', 90),
('Received', 65),
('Processed', 85),
('Received', 140),
('Processed', 160),
('Received', 100),
('Processed', 105);

INSERT INTO quotes (country, quote_amount) VALUES
('India', 1200),
('USA', 2500),
('UK', 1800),
('Germany', 2000),
('France', 1700),
('Japan', 3000),
('Canada', 2200),
('Australia', 2100),
('Brazil', 1500),
('Italy', 1600),
('Spain', 1400),
('China', 2800),
('Russia', 1900),
('Mexico', 1300),
('South Africa', 1100),
('UAE', 2600),
('Singapore', 2700),
('South Korea', 2400),
('Netherlands', 1750),
('Sweden', 1650);