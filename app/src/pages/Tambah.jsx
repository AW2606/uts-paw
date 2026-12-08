import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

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

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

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