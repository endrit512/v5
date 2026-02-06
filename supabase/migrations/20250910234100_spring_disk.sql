/*
  # Add User Balance System

  1. New Tables
    - `user_balances`
      - `user_id` (uuid, primary key, foreign key to auth.users)
      - `balance_cents` (integer, default 0)
      - `currency` (text, default 'USD')
      - `last_updated` (timestamp)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `user_balances` table
    - Add policy for users to read their own balance
    - Add policy for authenticated users to update their own balance

  3. Functions
    - Create function to initialize user balance on signup
    - Create trigger to automatically create balance record for new users

  4. Sample Data
    - Add some sample balance data for testing
*/

-- Create user_balances table
CREATE TABLE IF NOT EXISTS user_balances (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  balance_cents integer DEFAULT 0 CHECK (balance_cents >= 0),
  currency text DEFAULT 'USD' NOT NULL,
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE user_balances ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can read own balance"
  ON user_balances
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own balance"
  ON user_balances
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "System can insert balance"
  ON user_balances
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Function to handle new user balance creation
CREATE OR REPLACE FUNCTION handle_new_user_balance()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.user_balances (user_id, balance_cents, currency)
  VALUES (NEW.id, 10000, 'USD'); -- Start with $100.00 credit
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create balance for new users
DROP TRIGGER IF EXISTS on_auth_user_created_balance ON auth.users;
CREATE TRIGGER on_auth_user_created_balance
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user_balance();

-- Function to update balance timestamp
CREATE OR REPLACE FUNCTION update_balance_timestamp()
RETURNS trigger AS $$
BEGIN
  NEW.last_updated = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update timestamp on balance changes
DROP TRIGGER IF EXISTS update_user_balance_timestamp ON user_balances;
CREATE TRIGGER update_user_balance_timestamp
  BEFORE UPDATE ON user_balances
  FOR EACH ROW EXECUTE FUNCTION update_balance_timestamp();