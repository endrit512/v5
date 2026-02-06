/*
  # Comprehensive Orders System Migration

  1. Enhanced Orders Table
    - Complete order tracking with all necessary fields
    - Proper relationships and constraints
    - Status management and audit trail

  2. Order Items Table
    - Support for multiple items per order
    - Detailed plan information storage
    - Pricing and quantity tracking

  3. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
    - Secure data access patterns

  4. Indexes and Performance
    - Optimized queries for order retrieval
    - Efficient status and date filtering
*/

-- Create enhanced orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  order_number text UNIQUE NOT NULL DEFAULT 'ORD-' || to_char(now(), 'YYYYMMDD') || '-' || substr(gen_random_uuid()::text, 1, 8),
  
  -- Customer Information
  customer_email text NOT NULL,
  customer_name text,
  customer_phone text,
  customer_country text,
  
  -- Order Details
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded')),
  currency text NOT NULL DEFAULT 'USD',
  subtotal_cents integer NOT NULL DEFAULT 0 CHECK (subtotal_cents >= 0),
  tax_cents integer NOT NULL DEFAULT 0 CHECK (tax_cents >= 0),
  total_cents integer NOT NULL DEFAULT 0 CHECK (total_cents >= 0),
  
  -- Payment Information
  payment_method text,
  payment_provider text,
  payment_provider_id text,
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded')),
  
  -- Metadata
  notes text,
  metadata jsonb DEFAULT '{}',
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  
  -- Constraints
  CONSTRAINT valid_total CHECK (total_cents = subtotal_cents + tax_cents)
);

-- Create order items table for detailed plan information
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  
  -- Plan Information
  plan_id text NOT NULL,
  plan_name text NOT NULL,
  plan_description text,
  
  -- Plan Details
  data_amount text NOT NULL, -- e.g., "5GB", "Unlimited"
  validity_period text NOT NULL, -- e.g., "30 days", "7 days"
  coverage_region text NOT NULL, -- e.g., "Global", "Europe"
  
  -- Pricing
  unit_price_cents integer NOT NULL CHECK (unit_price_cents >= 0),
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  total_price_cents integer NOT NULL CHECK (total_price_cents >= 0),
  
  -- Features
  features jsonb DEFAULT '[]',
  
  -- Metadata
  metadata jsonb DEFAULT '{}',
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  
  -- Constraints
  CONSTRAINT valid_item_total CHECK (total_price_cents = unit_price_cents * quantity)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Create policies for orders table
CREATE POLICY "Users can view their own orders"
  ON orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own orders"
  ON orders
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own orders"
  ON orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create policies for order_items table
CREATE POLICY "Users can view their order items"
  ON order_items
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items for their orders"
  ON order_items
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

-- Create function to update order totals
CREATE OR REPLACE FUNCTION update_order_totals()
RETURNS TRIGGER AS $$
BEGIN
  -- Update the order total when order items change
  UPDATE orders 
  SET 
    subtotal_cents = (
      SELECT COALESCE(SUM(total_price_cents), 0) 
      FROM order_items 
      WHERE order_id = COALESCE(NEW.order_id, OLD.order_id)
    ),
    total_cents = (
      SELECT COALESCE(SUM(total_price_cents), 0) + COALESCE(tax_cents, 0)
      FROM order_items 
      WHERE order_id = COALESCE(NEW.order_id, OLD.order_id)
    ),
    updated_at = now()
  WHERE id = COALESCE(NEW.order_id, OLD.order_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update order totals
DROP TRIGGER IF EXISTS trigger_update_order_totals_insert ON order_items;
CREATE TRIGGER trigger_update_order_totals_insert
  AFTER INSERT ON order_items
  FOR EACH ROW
  EXECUTE FUNCTION update_order_totals();

DROP TRIGGER IF EXISTS trigger_update_order_totals_update ON order_items;
CREATE TRIGGER trigger_update_order_totals_update
  AFTER UPDATE ON order_items
  FOR EACH ROW
  EXECUTE FUNCTION update_order_totals();

DROP TRIGGER IF EXISTS trigger_update_order_totals_delete ON order_items;
CREATE TRIGGER trigger_update_order_totals_delete
  AFTER DELETE ON order_items
  FOR EACH ROW
  EXECUTE FUNCTION update_order_totals();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for orders updated_at
DROP TRIGGER IF EXISTS trigger_orders_updated_at ON orders;
CREATE TRIGGER trigger_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();