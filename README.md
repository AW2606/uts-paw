# Pusat Informasi Kuliner Sekitar ITERA

- **Nama:** Adhitya Warman
- **NIM:** 124140007
- **Kelas:** RA
- **Tema:** Direktori Kuliner Sekitar Kampus
- **Deployment:** https://aw2606.github.io/uts-paw/

![Tangkapan layar beranda](docs/beranda.png)

## Fitur

- Menampilkan ringkasan jumlah tempat makan dan jumlah kategori di halaman Beranda.
- Menampilkan daftar tempat makan di sekitar kampus ITERA yang dimuat dengan `fetch`.
- Pencarian berdasarkan judul tempat makan dan filter berdasarkan kategori.
- Halaman detail untuk melihat informasi lengkap tempat makan (Kategori, Alamat, Harga Rata-rata, Jam Buka) serta menghapus data.
- Form tambah tempat makan dengan validasi input judul, fitur **Saran Kategori & Ringkasan AI** (`POST /ai/saran-kuliner`), dan penyimpanan permanen ke basis data PostgreSQL melalui API FastAPI.
- Halaman statistik berisi tabel jumlah tempat makan per kategori.

## Menjalankan Backend FastAPI + PostgreSQL (Minggu 12)

```bash
cd api
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env   # isi DATABASE_URL ke PostgreSQL lokal (kuliner_124140007)
alembic upgrade head
psql -U postgres -d kuliner_124140007 -f seed.sql
fastapi dev app/main.py
```

- Dokumentasi Swagger UI: `http://localhost:8000/docs`

## Menjalankan Frontend React (`app/`)

```bash
cd app
npm install
npm run dev
```

## Konsep React yang dipakai

- Komponen fungsional dan props (`Layout`, `KartuItem`, `KotakPencarian`, `FilterKategori`, `RingkasanKoleksi`)
- State dan efek samping (`useState`, `useEffect`)
- Context API (`createContext`, `KoleksiProvider`, `useContext`)
- Custom Hook (`useLocalStorage`, `useKoleksi`)
- React Router (`Routes`, `Route`, `NavLink`, `Link`, `useParams`, `useNavigate`)
