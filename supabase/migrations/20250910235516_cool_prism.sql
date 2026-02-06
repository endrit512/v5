-- Create a function to update the updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a function to handle new user profiles
CREATE OR REPLACE FUNCTION handle_new_user_profiles()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, phone, country)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'phone',
    NEW.raw_user_meta_data->>'country'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a trigger to call handle_new_user_profiles on new auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user_profiles();

-- Create a function to handle new user balances
CREATE OR REPLACE FUNCTION handle_new_user_balance()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_balances (user_id, balance_cents, currency)
  VALUES (NEW.id, 0, 'USD'); -- Default balance and currency
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a trigger to call handle_new_user_balance on new auth.users
DROP TRIGGER IF EXISTS on_auth_user_created_balance ON auth.users;
CREATE TRIGGER on_auth_user_created_balance
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user_balance();

-- Create a function to update balance timestamp
CREATE OR REPLACE FUNCTION update_balance_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.last_updated = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add trigger to user_balances table
DROP TRIGGER IF EXISTS update_user_balance_timestamp ON public.user_balances;
CREATE TRIGGER update_user_balance_timestamp
BEFORE UPDATE ON public.user_balances
FOR EACH ROW EXECUTE FUNCTION update_balance_timestamp();

-- Add order_items table
CREATE TABLE public.order_items (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
    plan_id text NOT NULL,
    plan_name text NOT NULL,
    plan_description text,
    data_amount text NOT NULL,
    validity_period text NOT NULL,
    coverage_region text NOT NULL,
    unit_price_cents integer NOT NULL,
    quantity integer NOT NULL DEFAULT 1,
    total_price_cents integer NOT NULL,
    features text[],
    created_at timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to read their own order items"
ON public.order_items FOR SELECT
TO authenticated
USING (EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()));

CREATE POLICY "Allow system to insert order items"
ON public.order_items FOR INSERT
TO service_role, authenticated
WITH CHECK (true); -- More restrictive check can be added if needed

-- Update orders table to include total_cents and subtotal_cents
ALTER TABLE public.orders ADD COLUMN subtotal_cents integer;
ALTER TABLE public.orders ADD COLUMN tax_cents integer;
ALTER TABLE public.orders ADD COLUMN total_cents integer;
ALTER TABLE public.orders ADD COLUMN payment_method text;
ALTER TABLE public.orders ADD COLUMN payment_provider text;
ALTER TABLE public.orders ADD COLUMN payment_provider_id text;
ALTER TABLE public.orders ADD COLUMN payment_status text DEFAULT 'pending'::text;
ALTER TABLE public.orders ADD COLUMN notes text;
ALTER TABLE public.orders ADD COLUMN metadata jsonb;
ALTER TABLE public.orders ADD COLUMN completed_at timestamp with time zone;

-- Function to calculate order totals
CREATE OR REPLACE FUNCTION calculate_order_totals()
RETURNS TRIGGER AS $$
DECLARE
    v_subtotal_cents INTEGER;
    v_tax_cents INTEGER := 0; -- Assuming no tax for now, can be expanded
    v_total_cents INTEGER;
BEGIN
    SELECT SUM(total_price_cents)
    INTO v_subtotal_cents
    FROM public.order_items
    WHERE order_id = NEW.id;

    v_total_cents := v_subtotal_cents + v_tax_cents;

    UPDATE public.orders
    SET
        subtotal_cents = v_subtotal_cents,
        tax_cents = v_tax_cents,
        total_cents = v_total_cents
    WHERE id = NEW.id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to calculate order totals after order_items insert/update/delete
CREATE TRIGGER calculate_order_totals_trigger
AFTER INSERT OR UPDATE OR DELETE ON public.order_items
FOR EACH ROW EXECUTE FUNCTION calculate_order_totals();

-- Ensure orders.user_id is not null for RLS to work correctly with auth.uid()
ALTER TABLE public.orders ALTER COLUMN user_id SET NOT NULL;

-- Update existing policies on orders table to use new columns
DROP POLICY IF EXISTS "users insert own orders" ON public.orders;
CREATE POLICY "users insert own orders"
ON public.orders FOR INSERT
TO public
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "users select own orders" ON public.orders;
CREATE POLICY "users select own orders"
ON public.orders FOR SELECT
TO public
USING (auth.uid() = user_id);

-- Add a policy for updating orders (e.g., by system or user for status)
CREATE POLICY "users update own orders"
ON public.orders FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Add a policy for deleting orders (if allowed)
CREATE POLICY "users delete own orders"
ON public.orders FOR DELETE
TO authenticated
USING (auth.uid() = user_id);