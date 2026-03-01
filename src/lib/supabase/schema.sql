-- Locations table
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT DEFAULT 'Karachi',
  phone TEXT,
  whatsapp TEXT,
  google_maps_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Services table  
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- 'hair' | 'skin' | 'bridal' | 'nails' | 'makeup'
  description TEXT,
  duration_minutes INTEGER,
  price_min INTEGER, -- in PKR
  price_max INTEGER,
  is_popular BOOLEAN DEFAULT false,
  slots_remaining INTEGER DEFAULT 10,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  service_id UUID REFERENCES services(id),
  location_id UUID REFERENCES locations(id),
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending' | 'confirmed' | 'cancelled'
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert seed data for locations
INSERT INTO locations (name, address, whatsapp) VALUES
  ('DHA Phase V', 'Plot 23, Lane 5, Phase V, DHA Karachi', '+923001234567'),
  ('Clifton Block 9', 'Shop 7, Do Darya Road, Clifton, Karachi', '+923001234568'),
  ('Gulshan-e-Iqbal', 'Block 13-D, Main University Road, Gulshan, Karachi', '+923001234569'),
  ('Defence Phase II', 'Street 4, Phase II, Defence Housing, Karachi', '+923001234570');
