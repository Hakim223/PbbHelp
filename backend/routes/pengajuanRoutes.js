import express from "express";
import Pengajuan from "../models/Pengajuan.js";
import multer from "multer";
import path from "path";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "./uploads"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // max 50mb
});


router.get("/", async (req, res) => {
  const data = await Pengajuan.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  try {
    const data = new Pengajuan({
      ...req.body,
      status: "DISPOSISI",
    });

    await data.save();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const updated = await Pengajuan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Pengajuan.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }
    res.json({ message: "Berkas berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/:id/arsip", upload.single("arsip"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "File tidak ditemukan" });

    const updated = await Pengajuan.findByIdAndUpdate(
      req.params.id,
      {
        arsip: {
          name: req.file.originalname,
          path: req.file.path,
          uploadedAt: new Date(),
        },
      },
      { new: true }
    );

    res.json({ message: "Arsip berhasil disimpan", data: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/:id/arsip/download", async (req, res) => {
  try {
    const pengajuan = await Pengajuan.findById(req.params.id);
    if (!pengajuan?.arsip) return res.status(404).send("File tidak ditemukan");

    res.download(path.resolve(pengajuan.arsip.path), pengajuan.arsip.name);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// GET laporan tahunan
router.get("/laporan/:tahun", async (req, res) => {
  const tahun = parseInt(req.params.tahun);
  if (isNaN(tahun)) return res.status(400).json({ error: "Tahun tidak valid" });

  try {
    const semua = await Pengajuan.find();
    const filtered = semua.filter((d) => {
      const tgl = new Date(d.tanggalPengajuan);
      return tgl.getFullYear() === tahun;
    });

    const dikabulkan = filtered.filter((d) => d.status === "SK").length;
    const ditolak = filtered.filter((d) => d.status === "SURAT_JAWABAN").length;
    const total = filtered.length;
    const proses = total - (dikabulkan + ditolak);
    const totalKetetapan = filtered.reduce(
      (acc, curr) => acc + (Number(curr.ketetapanBerjalan) || 0),
      0
    );

    const dasarMap = {};
    filtered.forEach((d) => {
      const dasar = d.dasar || "Tidak Diketahui";
      dasarMap[dasar] = (dasarMap[dasar] || 0) + 1;
    });

    const perDasar = Object.entries(dasarMap).map(([dasar, jumlah]) => ({
      dasar,
      jumlah,
    }));

    res.json({ total, dikabulkan, ditolak, proses, totalKetetapan, perDasar });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;
