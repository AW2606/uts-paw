from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.ai_service import SaranKulinerIn, SaranKulinerOut, minta_saran_kuliner
from app.database import get_db
from app.models import Item, Kategori
from app.schemas import ItemIn, ItemOut, KategoriOut

app = FastAPI(title="API Direktori Kuliner Sekitar ITERA")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "https://aw2606.github.io",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

DB = Annotated[Session, Depends(get_db)]


def _to_item_out(item: Item) -> ItemOut:
    return ItemOut(
        id=item.id,
        judul=item.judul,
        kategori=item.kategori_rel.nama,
        kategoriId=item.kategori_id,
        alamat=item.alamat,
        hargaRataRata=item.harga_rata_rata,
        jamBuka=item.jam_buka,
    )


def _find_kategori(db: Session, nama_kategori: str) -> Kategori:
    kat = db.scalar(select(Kategori).where(Kategori.nama == nama_kategori.strip()))
    if kat is None:
        raise HTTPException(
            status_code=422,
            detail=f"Kategori '{nama_kategori}' tidak terdaftar",
        )
    return kat


@app.get("/")
def beranda():
    return {"pesan": "API Direktori Kuliner ITERA berjalan"}


@app.get("/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: DB):
    return db.scalars(select(Kategori).order_by(Kategori.id)).all()


@app.get("/items", response_model=list[ItemOut])
def daftar_items(db: DB, kategori: str | None = None, q: str | None = None):
    stmt = select(Item).options(joinedload(Item.kategori_rel)).order_by(Item.id)
    if kategori and kategori != "Semua":
        stmt = stmt.join(Item.kategori_rel).where(Kategori.nama == kategori)
    if q:
        stmt = stmt.where(Item.judul.ilike(f"%{q}%"))
    items = db.scalars(stmt).all()
    return [_to_item_out(item) for item in items]


@app.get("/items/{item_id}", response_model=ItemOut)
def detail_item(item_id: int, db: DB):
    item = db.scalar(
        select(Item).options(joinedload(Item.kategori_rel)).where(Item.id == item_id)
    )
    if item is None:
        raise HTTPException(status_code=404, detail="Tempat makan tidak ditemukan")
    return _to_item_out(item)


@app.post("/items", response_model=ItemOut, status_code=201)
def tambah_item(body: ItemIn, db: DB):
    judul_bersih = body.judul.strip()
    if len(judul_bersih) < 3:
        raise HTTPException(
            status_code=422,
            detail="Judul wajib diisi, minimal 3 karakter.",
        )
    kat = _find_kategori(db, body.kategori)
    baru = Item(
        judul=judul_bersih,
        kategori_id=kat.id,
        alamat=body.alamat.strip(),
        harga_rata_rata=body.hargaRataRata,
        jam_buka=body.jamBuka.strip(),
    )
    db.add(baru)
    db.commit()
    db.refresh(baru)
    baru.kategori_rel = kat
    return _to_item_out(baru)


@app.put("/items/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, body: ItemIn, db: DB):
    item = db.scalar(select(Item).where(Item.id == item_id))
    if item is None:
        raise HTTPException(status_code=404, detail="Tempat makan tidak ditemukan")
    judul_bersih = body.judul.strip()
    if len(judul_bersih) < 3:
        raise HTTPException(
            status_code=422,
            detail="Judul wajib diisi, minimal 3 karakter.",
        )
    kat = _find_kategori(db, body.kategori)
    item.judul = judul_bersih
    item.kategori_id = kat.id
    item.alamat = body.alamat.strip()
    item.harga_rata_rata = body.hargaRataRata
    item.jam_buka = body.jamBuka.strip()
    db.commit()
    db.refresh(item)
    item.kategori_rel = kat
    return _to_item_out(item)


@app.delete("/items/{item_id}", status_code=204)
def hapus_item(item_id: int, db: DB):
    item = db.scalar(select(Item).where(Item.id == item_id))
    if item is None:
        raise HTTPException(status_code=404, detail="Tempat makan tidak ditemukan")
    db.delete(item)
    db.commit()


@app.post("/ai/saran-kuliner", response_model=SaranKulinerOut)
async def saran_kuliner(body: SaranKulinerIn):
    return await minta_saran_kuliner(body.judul, body.catatan)
