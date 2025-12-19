import mongoose from "mongoose";

const PengajuanSchema = new mongoose.Schema(
  {
    jenis: { type: String, required: true }, 

    noPelayanan: String,
    nop: String,
    namaWp: String,
    namaPemohon: String,
    tanggalPengajuan: Date,
    alamatOp: String,
    statusPbbSebelumnya: String,
    noHp: String,
    persentaseKeringanan: Number,
    ketetapanSebelumnya: Number,
    ketetapanBerjalan: Number,
      status: {
        type: String,
        default: "DISPOSISI",
    },
      arsip: {
        name: String,
        data: String,
        uploadedAt: Date,
    },
    pdfLastCreated: String,
    labaRugi: Number,      
    skCagarBudaya: String,
    luasTanah: Number,
    kolektif: String,
    nomorSkKolektif: String,
    penghasilan: Number,
    jenisPensiunan: String,
    nomorSkPensiun: String,
    golongan: String,
    statusVeteran: String,
    namaVeteran: String,
    skVeteran: String,
  },
  { timestamps: true }
);

export default mongoose.model("Pengajuan", PengajuanSchema);
