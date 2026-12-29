-- Product searching and filtering
CREATE INDEX idx_products_category
ON products(category_id);

CREATE INDEX idx_products_brand
ON products(brand_id);

CREATE INDEX idx_products_name
ON products(product_name);

-- Product variants
CREATE INDEX idx_variants_product
ON product_variants(product_id);

CREATE INDEX idx_variants_size_color
ON product_variants(size, color);

-- Inventory
CREATE INDEX idx_inventory_stock
ON inventory(stock_quantity);

-- Customer orders
CREATE INDEX idx_orders_user
ON orders(user_id);

CREATE INDEX idx_orders_date
ON orders(order_date);

CREATE INDEX idx_orders_status
ON orders(status);

-- Order items
CREATE INDEX idx_order_items_order
ON order_items(order_id);

-- Payments
CREATE INDEX idx_payments_order
ON payments(order_id);

-- Reviews
CREATE INDEX idx_reviews_product
ON reviews(product_id);

-- Audit and inventory history
CREATE INDEX idx_inventory_logs_variant
ON inventory_logs(variant_id);

CREATE INDEX idx_audit_logs_created
ON audit_logs(created_at);