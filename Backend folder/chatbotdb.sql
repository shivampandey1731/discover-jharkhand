CREATE DATABASE  jharkhand_tourism;
USE jharkhand_tourism;
CREATE TABLE cities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  ideal_days INT NOT NULL,
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT
);
INSERT INTO cities (name, ideal_days, description_en, description_hi, description_mr) VALUES
('Ranchi', 3,
 'Capital city with waterfalls and scenic viewpoints',
 'झरनों और प्राकृतिक सुंदरता वाला शहर',
 'धबधबे आणि निसर्ग सौंदर्य असलेले शहर'),

('Dhanbad', 2,
 'Coal capital with temples and heritage sites',
 'कोयला नगरी और धार्मिक स्थल',
 'कोळसा नगरी व धार्मिक स्थळे'),

('Deoghar', 2,
 'Famous pilgrimage city of Baba Baidyanath',
 'बाबा बैद्यनाथ धाम का पवित्र शहर',
 'बाबा बैद्यनाथ धामचे पवित्र शहर');
 
 CREATE TABLE destinations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50),
  distance_from_city INT,   -- km
  visit_hours INT,
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT,
  FOREIGN KEY (city_id) REFERENCES cities(id)
);
INSERT INTO destinations
(city_id, name, category, distance_from_city, visit_hours,
 description_en, description_hi, description_mr)
VALUES
(1, 'Hundru Falls', 'Waterfall', 45, 4,
 'Highest waterfall in Jharkhand',
 'झारखंड का सबसे ऊँचा झरना',
 'झारखंडमधील सर्वात उंच धबधबा'),

(1, 'Patratu Valley', 'Scenic', 35, 5,
 'Beautiful valley and dam view',
 'सुंदर घाटी और बाँध दृश्य',
 'सुंदर दरी आणि धरण दृश्य'),

(1, 'Rock Garden', 'Scenic', 10, 2,
 'Rock formations with city view',
 'शहर का सुंदर दृश्य',
 'शहराचे सुंदर दृश्य'),

(3, 'Baidyanath Dham', 'Temple', 2, 3,
 'One of the 12 Jyotirlingas of Lord Shiva',
 'भगवान शिव के 12 ज्योतिर्लिंगों में से एक',
 'भगवान शिवाचे 12 ज्योतिर्लिंगांपैकी एक');

CREATE TABLE hotels (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  name VARCHAR(100),
  type VARCHAR(50),          -- hotel, homestay, eco-stay
  budget_level VARCHAR(20),  -- budget, mid, premium
  phone VARCHAR(20),
  email VARCHAR(100),
  address TEXT,
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT,
  FOREIGN KEY (city_id) REFERENCES cities(id)
);

INSERT INTO hotels
(city_id, name, type, budget_level, phone, email, address,
 description_en, description_hi, description_mr)
VALUES
(1, 'Forest View Stay', 'Eco Homestay', 'Budget',
 '9876543210', 'forestview@stay.com', 'Near Hundru Falls, Ranchi',
 'Budget eco homestay near Hundru Falls',
 'हुंडरू के पास बजट इको होमस्टे',
 'हुंडरूजवळ बजेट इको होमस्टे'),

(3, 'Netarhat Residency', 'Hotel', 'Mid',
 '9123456789', 'netarhat@residency.com', 'Main Road, Netarhat',
 'Comfortable hill station stay',
 'आरामदायक हिल स्टेशन होटल',
 'आरामदायक हिल स्टेशन निवास');

CREATE TABLE transport_options (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  transport_type VARCHAR(50),   -- railway, bus, taxi, local
  station_name VARCHAR(100),
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT,
  FOREIGN KEY (city_id) REFERENCES cities(id)
);
INSERT INTO transport_options
(city_id, transport_type, station_name,
 description_en, description_hi, description_mr)
VALUES
(1, 'Railway', 'Ranchi Junction',
 'Well connected to major cities like Delhi and Kolkata',
 'दिल्ली और कोलकाता से अच्छी कनेक्टिविटी',
 'दिल्ली आणि कोलकाताशी चांगली जोडणी'),

(1, 'Local', NULL,
 'Buses and taxis available for nearby tourist spots',
 'पास के पर्यटन स्थलों के लिए बस और टैक्सी उपलब्ध',
 'जवळच्या पर्यटन स्थळांसाठी बस व टॅक्सी उपलब्ध');

CREATE TABLE local_markets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  name VARCHAR(100),
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT,
  FOREIGN KEY (city_id) REFERENCES cities(id)
);

INSERT INTO local_markets
(city_id, name, description_en, description_hi, description_mr)
VALUES
(1, 'Tribal Handicraft Market',
 'Local tribal handicrafts and souvenirs',
 'स्थानीय आदिवासी हस्तशिल्प और स्मृति चिन्ह',
 'स्थानिक आदिवासी हस्तकला व स्मृतिचिन्ह');

CREATE TABLE activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city_id INT NOT NULL,
  activity_type VARCHAR(50),   -- trekking, safari, temple visit
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT,
  FOREIGN KEY (city_id) REFERENCES cities(id)
);

INSERT INTO activities
(city_id, activity_type, description_en, description_hi, description_mr)
VALUES
(1, 'Trekking',
 'Short treks around waterfalls and hills',
 'झरनों और पहाड़ियों के आसपास ट्रेकिंग',
 'धबधबे व टेकड्यांभोवती ट्रेकिंग'),

(3, 'Temple Visit',
 'Pilgrimage activities at Baidyanath Dham',
 'बैद्यनाथ धाम में तीर्थ यात्रा',
 'बैद्यनाथ धाम येथे तीर्थयात्रा');
 
 CREATE TABLE destination_transport (
  id INT AUTO_INCREMENT PRIMARY KEY,
  destination_id INT NOT NULL,
  transport_mode ENUM('Bus','Taxi','Train','Auto') NOT NULL,
  from_location VARCHAR(100),
  to_location VARCHAR(100),
  duration_minutes INT,
  approx_cost INT,
  frequency VARCHAR(100),
  description_en TEXT,
  description_hi TEXT,
  description_mr TEXT,
  FOREIGN KEY (destination_id) REFERENCES destinations(id)
);
INSERT INTO destination_transport
(destination_id, transport_mode, from_location, to_location,
 duration_minutes, approx_cost, frequency,
 description_en, description_hi, description_mr)
VALUES
(1, 'Bus', 'Ranchi Bus Stand', 'Hundru Falls',
 120, 150, 'Every 30 minutes',
 'Regular buses from Ranchi Bus Stand via Angara.',
 'रांची बस स्टैंड से अंगड़ा होते हुए नियमित बसें उपलब्ध हैं।',
 'रांची बस स्थानकावरून अंगडामार्गे नियमित बस उपलब्ध आहेत.'),

(1, 'Taxi', 'Ranchi', 'Hundru Falls',
 90, 1800, 'On demand',
 'Private taxis are faster and more comfortable.',
 'निजी टैक्सी तेज़ और आरामदायक विकल्प है।',
 'खाजगी टॅक्सी हा जलद आणि आरामदायक पर्याय आहे.');
 
 INSERT INTO destination_transport
(destination_id, transport_mode, from_location, to_location,
 duration_minutes, approx_cost, frequency,
 description_en, description_hi, description_mr)
VALUES
(2, 'Taxi', 'Ranchi', 'Patratu Valley',
 75, 1200, 'On demand',
 'Taxi is the preferred option due to scenic hilly roads.',
 'पहाड़ी रास्तों के कारण टैक्सी सबसे अच्छा विकल्प है।',
 'डोंगराळ रस्त्यांमुळे टॅक्सी सर्वोत्तम पर्याय आहे.');

INSERT INTO destination_transport
(destination_id, transport_mode, from_location, to_location,
 duration_minutes, approx_cost, frequency,
 description_en, description_hi, description_mr)
VALUES
(3, 'Bus', 'Ranchi Bus Stand', 'Netarhat',
 300, 450, 'Morning & evening',
 'Direct buses available twice daily.',
 'दिन में दो बार सीधी बस उपलब्ध है।',
 'दिवसातून दोन वेळा थेट बस उपलब्ध आहे.'),

(3, 'Taxi', 'Ranchi', 'Netarhat',
 240, 3500, 'On demand',
 'Private taxis are convenient for hill travel.',
 'पहाड़ी यात्रा के लिए निजी टैक्सी सुविधाजनक है।',
 'डोंगर प्रवासासाठी खाजगी टॅक्सी सोयीस्कर आहे.');
ALTER TABLE activities
ADD COLUMN category VARCHAR(50) AFTER activity_type;
UPDATE activities
SET category = 'Nature' WHERE id=5;

UPDATE activities
SET category = 'Religious'
WHERE id=6;


select * from destination_transport;
select * from activities;
select * from cities;
select * from destinations;
select * from hotels;
select * from transport_options;
select * from local_markets;