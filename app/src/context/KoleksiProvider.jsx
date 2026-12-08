import { useEffect, useState } from 'react'
import { KoleksiContext } from './koleksiContext.js'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let aktif = true
    async function muat() {
      try {
        const res = await fetch(`${API_URL}/items`)
        if (!res.ok) throw new Error(`Gagal memuat data (status ${res.status})`)
        const data = await res.json()
        if (aktif) setItems(data)
      } catch (err) {
        if (aktif) setError(err.message)
      } finally {
        if (aktif) setLoading(false)
      }
    }
    muat()
    return () => {
      aktif = false
    }
  }, [])

  const tambah = async (item) => {
    const res = await fetch(`${API_URL}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      const msg = Array.isArray(data.detail)
        ? data.detail[0]?.msg
        : data.detail
      throw new Error(msg || `Gagal menambah data (status ${res.status})`)
    }
    const baru = await res.json()
    setItems((lama) => [...lama, baru])
    return baru
  }

  const ubah = async (id, item) => {
    const res = await fetch(`${API_URL}/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      throw new Error(data.detail || `Gagal mengubah data (status ${res.status})`)
    }
    const diperbarui = await res.json()
    setItems((lama) => lama.map((i) => (String(i.id) === String(id) ? diperbarui : i)))
    return diperbarui
  }

  const hapus = async (id) => {
    const res = await fetch(`${API_URL}/items/${id}`, { method: 'DELETE' })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      throw new Error(data.detail || `Gagal menghapus data (status ${res.status})`)
    }
    setItems((lama) => lama.filter((item) => String(item.id) !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ items, loading, error, tambah, ubah, hapus }}>
      {children}
    </KoleksiContext.Provider>
  )
}
