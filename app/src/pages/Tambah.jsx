import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

const AWAL = {
  judul: '',
  kategori: 'Nasi',
  alamat: '',
  hargaRataRata: 15000,
  jamBuka: '08:00-22:00',
}

export default function Tambah() {
  const { tambah } = useKoleksi()
  const navigate = useNavigate()
  const [form, setForm] = useState(AWAL)
  const [galat, setGalat] = useState('')

  const [catatanAi, setCatatanAi] = useState('')
  const [memuatAi, setMemuatAi] = useState(false)
  const [galatAi, setGalatAi] = useState('')
  const [keyakinanAi, setKeyakinanAi] = useState('')
  const [ringkasanAi, setRingkasanAi] = useState('')
  const [adaHasilAi, setAdaHasilAi] = useState(false)
  const kendaliAi = useRef(null)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const mintaSaranAi = async () => {
    if (form.judul.trim().length < 3) {
      setGalat('Judul wajib diisi minimal 3 karakter sebelum meminta saran AI.')
      return
    }
    kendaliAi.current = new AbortController()
    setMemuatAi(true)
    setGalat('')
    setGalatAi('')

    try {
      const res = await fetch(`${API_URL}/ai/saran-kuliner`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          judul: form.judul.trim(),
          catatan: catatanAi.trim(),
        }),
        signal: kendaliAi.current.signal,
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(
          data.detail || `Layanan AI gagal merespons (status ${res.status}). Silakan coba lagi.`
        )
      }

      const data = await res.json()
      setKeyakinanAi(data.keyakinan || 'sedang')
      setRingkasanAi(data.ringkasan || '')
      setAdaHasilAi(true)
      if (data.kategori && data.keyakinan !== 'rendah') {
        setForm((prev) => ({ ...prev, kategori: data.kategori }))
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setGalatAi(
          err.message === 'Failed to fetch'
            ? 'Server API tidak terjangkau. Pastikan FastAPI berjalan lalu coba lagi.'
            : err.message
        )
      }
    } finally {
      setMemuatAi(false)
    }
  }

  const batalSaranAi = () => {
    kendaliAi.current?.abort()
  }

  const simpan = async (e) => {
    e.preventDefault()
    if (form.judul.trim().length < 3) {
      setGalat('Judul wajib diisi, minimal 3 karakter.')
      return
    }
    try {
      setGalat('')
      await tambah({
        ...form,
        judul: form.judul.trim(),
        hargaRataRata: Number(form.hargaRataRata),
      })
      navigate('/koleksi')
    } catch (err) {
      setGalat(err.message)
    }
  }

  return (
    <section className="halaman-tambah">
      <h1>Tambah Tempat Makan</h1>
      <p className="subjudul-tambah">
        Tambahkan informasi tempat makan baru di sekitar kampus ITERA ke dalam direktori.
      </p>

      <form className="formulir" onSubmit={simpan} noValidate>
        <label htmlFor="judul">Judul</label>
        <input
          id="judul"
          name="judul"
          placeholder="Contoh: Ayam Geprek Mba Uwa"
          value={form.judul}
          onChange={ubah}
        />
        {galat && <p role="alert">{galat}</p>}

        <label htmlFor="catatanAi">Catatan menu singkat (opsional untuk Saran AI)</label>
        <input
          id="catatanAi"
          name="catatanAi"
          placeholder="Contoh: Jual es teh manis, lemon tea, dan susu segar"
          value={catatanAi}
          onChange={(e) => setCatatanAi(e.target.value)}
        />

        <div className="aksi-ai">
          <button
            type="button"
            className="tombol-ai"
            onClick={mintaSaranAi}
            disabled={memuatAi || form.judul.trim().length < 3}
          >
            {memuatAi ? 'Meminta saran AI...' : 'Saran Kategori & Ringkasan AI'}
          </button>
          {memuatAi && (
            <button type="button" className="tombol-batal-ai" onClick={batalSaranAi}>
              Batal
            </button>
          )}
        </div>

        {memuatAi && (
          <p role="status" className="status-ai">
            Meminta saran AI, biasanya 3 sampai 10 detik...
          </p>
        )}

        {galatAi && <p role="alert">{galatAi}</p>}

        {adaHasilAi && (
          <div className="kotak-hasil-ai">
            <p className="label-ai">
              Dibuat AI, periksa sebelum dipakai · Keyakinan: {keyakinanAi}
            </p>
            {keyakinanAi === 'rendah' && (
              <p className="peringatan-rendah">
                Keyakinan model rendah — silakan pilih kategori secara manual.
              </p>
            )}
            <label htmlFor="ringkasanAi">Ringkasan AI (dapat diedit)</label>
            <textarea
              id="ringkasanAi"
              rows={3}
              value={ringkasanAi}
              onChange={(e) => setRingkasanAi(e.target.value)}
            />
          </div>
        )}

        <label htmlFor="kategori">Kategori</label>
        <select id="kategori" name="kategori" value={form.kategori} onChange={ubah}>
          <option>Nasi</option>
          <option>Jajanan</option>
          <option>Mie</option>
          <option>Minuman</option>
        </select>

        <label htmlFor="alamat">Alamat</label>
        <input
          id="alamat"
          name="alamat"
          placeholder="Contoh: Jl. Lapas Raya, Way Huwi"
          value={form.alamat}
          onChange={ubah}
        />

        <label htmlFor="hargaRataRata">Harga Rata-rata</label>
        <input
          id="hargaRataRata"
          name="hargaRataRata"
          type="number"
          value={form.hargaRataRata}
          onChange={ubah}
        />

        <label htmlFor="jamBuka">Jam Buka</label>
        <input
          id="jamBuka"
          name="jamBuka"
          placeholder="08:00-22:00"
          value={form.jamBuka}
          onChange={ubah}
        />

        <button type="submit">Simpan</button>
      </form>
    </section>
  )
}
