CREATE TABLE kategori (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE item (
  id SERIAL PRIMARY KEY,
  judul VARCHAR(120) NOT NULL CHECK (char_length(trim(judul)) >= 3),
  kategori_id INT NOT NULL REFERENCES kategori(id) ON DELETE RESTRICT,
  alamat TEXT NOT NULL,
  harga_rata_rata INT NOT NULL CHECK (harga_rata_rata >= 0),
  jam_buka VARCHAR(30) NOT NULL
);
