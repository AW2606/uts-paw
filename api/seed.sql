INSERT INTO kategori (nama) VALUES
  ('Nasi'),
  ('Jajanan'),
  ('Mie'),
  ('Minuman')
ON CONFLICT (nama) DO NOTHING;

INSERT INTO item (judul, kategori_id, alamat, harga_rata_rata, jam_buka) VALUES
  ('Ayam Geprek Mba Uwa', (SELECT id FROM kategori WHERE nama = 'Nasi'), 'Jl. Perum Pemda Wayhui', 12000, '08:00-22:00'),
  ('Sate Madura Belwis', (SELECT id FROM kategori WHERE nama = 'Jajanan'), 'Jalan Lapas Raya', 16000, '19:00-23:00'),
  ('Sentra ITERA', (SELECT id FROM kategori WHERE nama = 'Jajanan'), 'Kampus ITERA, Way Huwi', 20000, '06:00-11:00'),
  ('Mie Ayam Belwis', (SELECT id FROM kategori WHERE nama = 'Mie'), 'Jalan lapas Raya', 13000, '18:00-23:00'),
  ('Jus Arunika', (SELECT id FROM kategori WHERE nama = 'Minuman'), 'Jalan Lapas Raya', 5000, '09:00-23:00'),
  ('Seblak Airan', (SELECT id FROM kategori WHERE nama = 'Jajanan'), 'Jl.Airan Raya', 15000, '09:00-18:00'),
  ('Nuju Korpri', (SELECT id FROM kategori WHERE nama = 'Minuman'), 'Jl.Ryacudu No.5', 23000, '00:00-00:00'),
  ('Ayam Geprek Putra Tanjung', (SELECT id FROM kategori WHERE nama = 'Nasi'), 'Jl.Lapas Raya', 12000, '12:00-23:00'),
  ('Nasi Padang Airan', (SELECT id FROM kategori WHERE nama = 'Nasi'), 'Jl.Raden Saleh', 13000, '09:00-19:00'),
  ('Martabak Telur Arunika', (SELECT id FROM kategori WHERE nama = 'Jajanan'), 'Jl.Lapas Raya', 7000, '18:00-23:00');
