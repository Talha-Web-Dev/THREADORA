-- ==========================================
-- THREADORA SAMPLE DATA
-- ==========================================

-- Categories
INSERT INTO categories (category_name, description)
VALUES
('Men', 'Men clothing collection'),
('Women', 'Women clothing collection'),
('Kids', 'Kids clothing collection');

-- Brands
INSERT INTO brands (brand_name, description)
VALUES
('Threadora Originals', 'Premium everyday clothing'),
('Urban Wear', 'Modern streetwear collection');

-- Products
INSERT INTO products
(category_id, brand_id, product_name, description, base_price, is_featured)
VALUES
(1, 1, 'Classic Cotton Shirt', 'Premium cotton shirt', 2499, TRUE),
(1, 2, 'Casual Denim Jeans', 'Comfortable denim jeans', 3499, TRUE),
(2, 1, 'Women Summer Dress', 'Elegant summer dress', 3999, TRUE),
(2, 2, 'Women Casual Top', 'Modern casual top', 1999, FALSE),
(3, 1, 'Kids Cotton T-Shirt', 'Soft cotton t-shirt', 1299, FALSE);

-- Product variants
INSERT INTO product_variants
(product_id, sku, size, color, price)
VALUES
(1, 'TH-SH-S-BLK', 'S', 'Black', 2499),
(1, 'TH-SH-M-BLK', 'M', 'Black', 2499),
(1, 'TH-SH-L-BLK', 'L', 'Black', 2499),
(2, 'TH-JN-M-BLU', 'M', 'Blue', 3499),
(2, 'TH-JN-L-BLU', 'L', 'Blue', 3499),
(3, 'TH-DR-M-RED', 'M', 'Red', 3999),
(4, 'TH-TP-S-WHT', 'S', 'White', 1999),
(5, 'TH-KT-XS-GRN', 'XS', 'Green', 1299);

-- Inventory
INSERT INTO inventory (variant_id, stock_quantity)
VALUES
(1, 20),
(2, 15),
(3, 10),
(4, 12),
(5, 8),
(6, 14),
(7, 18),
(8, 25);