from pydantic import BaseModel, ConfigDict, Field


class KategoriOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    nama: str


class ItemIn(BaseModel):
    judul: str = Field(min_length=3, max_length=120)
    kategori: str = Field(min_length=1, max_length=50)
    alamat: str = Field(min_length=1)
    hargaRataRata: int = Field(ge=0)
    jamBuka: str = Field(min_length=1, max_length=30)


class ItemOut(BaseModel):
    id: int
    judul: str
    kategori: str
    kategoriId: int
    alamat: str
    hargaRataRata: int
    jamBuka: str
