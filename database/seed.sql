USE shopmini;

INSERT INTO categories (id, name) VALUES
(1, 'Porsche'),
(2, 'BMW'),
(3, 'Toyota'),
(4, 'VinFast');

INSERT INTO products (id, name, price, image_url, description, stock, category_id) VALUES
(1, 'Porsche 911 GT3', 15900000000, '/images/cars/porsche-911-gt3-exterior.jpg', 'Xe thể thao động cơ boxer.', 12, 1),
(2, 'Porsche Taycan Turbo S', 6490000000, '/images/cars/porsche-taycan-turbo-s-exterior.jpg', 'Sedan thể thao chạy điện.', 5, 1),
(54, 'Porsche Macan 4 Electric', 3660000000, '/images/cars/porsche-macan-4-exterior.jpg', 'SUV điện của Porsche.', 4, 1),
(3, 'BMW M4 Competition', 5290000000, '/images/cars/bmw-m4-silver-exterior.jpg', 'Coupe thể thao hiệu năng cao.', 0, 2),
(7, 'BMW X5 M Competition', 7390000000, '/images/cars/bmw-x5-m-exterior.jpg', 'SUV hiệu năng cao của BMW.', 5, 2),
(8, 'BMW M340i xDrive', 3250000000, '/images/cars/bmw-m340i-exterior.jpg', 'Sedan thể thao dẫn động xDrive.', 3, 2),
(4, 'Toyota Corolla Cross Hybrid', 799000000, '/images/cars/toyota-corolla-cross-exterior.jpg', 'SUV đô thị sử dụng động cơ hybrid.', 20, 3),
(14, 'Toyota Camry Hybrid', 1560000000, '/images/cars/toyota-camry-hybrid-exterior.jpg', 'Sedan sử dụng động cơ hybrid.', 3, 3),
(46, 'Toyota RAV4 Hybrid', 1730000000, '/images/cars/toyota-rav4-exterior.jpg', 'SUV năm chỗ sử dụng động cơ hybrid.', 2, 3),
(5, 'VinFast VF 6', 669000000, '/images/cars/vinfast-vf-6-exterior.jpg', 'SUV điện cỡ nhỏ.', 8, 4),
(28, 'VinFast VF 8 Plus', 1099000000, '/images/cars/vinfast-vf-8-exterior.jpg', 'SUV điện hai hàng ghế.', 2, 4),
(81, 'VinFast VF 7', 859000000, '/images/cars/vinfast-vf-7-exterior.jpg', 'SUV điện của VinFast.', 0, 4);
