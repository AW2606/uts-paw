from sqlalchemy import CheckConstraint, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Kategori(Base):
    __tablename__ = "kategori"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nama: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    items: Mapped[list["Item"]] = relationship(back_populates="kategori_rel")


class Item(Base):
    __tablename__ = "item"
    __table_args__ = (
        CheckConstraint("char_length(trim(judul)) >= 3", name="item_judul_check"),
        CheckConstraint("harga_rata_rata >= 0", name="item_harga_check"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    judul: Mapped[str] = mapped_column(String(120), nullable=False)
    kategori_id: Mapped[int] = mapped_column(
        ForeignKey("kategori.id", ondelete="RESTRICT"), nullable=False
    )
    alamat: Mapped[str] = mapped_column(Text, nullable=False)
    harga_rata_rata: Mapped[int] = mapped_column(Integer, nullable=False)
    jam_buka: Mapped[str] = mapped_column(String(30), nullable=False)

    kategori_rel: Mapped[Kategori] = relationship(back_populates="items")
