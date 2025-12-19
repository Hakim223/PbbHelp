import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Chip,
} from "@mui/material";
import { ArrowBackIosNew, ArrowForwardIos } from "@mui/icons-material";
import { generatePDF, getTemplateOptionsForTask } from "../../helpers/pdfGenerator";

const COLUMNS = [
  { id: "DISPOSISI", title: "Berkas Disposisi" },
  { id: "LHP", title: "Laporan Hasil Pengurangan" },
  { id: "TELAAH", title: "Telaah Staf" },
  { id: "SURAT_JAWABAN", title: "Surat Jawaban" },
  { id: "SK", title: "Surat Keputusan" },
];

const DASAR_OPTIONS = [
  "Veteran",
  "Pensiunan",
  "Lahan Pertanian",
  "MBR",
  "Peningkatan NJOP",
  "Cagar Budaya",
  "Badan",
  "Perguruan Tinggi Swasta",
];

const initialData = {
  DISPOSISI: [],
  LHP: [],
  TELAAH: [],
  SURAT_JAWABAN: [],
  SK: [],
};

const COLUMN_WIDTH = 340;

export default function KanbanBoard() {
  const [tasks, setTasks] = useState(initialData);
  const [dragOverCol, setDragOverCol] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterColumn, setFilterColumn] = useState("ALL");
  const [templateOptions, setTemplateOptions] = useState([]);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [arsipModalOpen, setArsipModalOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5001/api/pengajuans");
        const data = await res.json();

        const dataByStatus = {
          DISPOSISI: [],
          LHP: [],
          TELAAH: [],
          SURAT_JAWABAN: [],
          SK: [],
        };

        const normalized = data.map((item) => ({
          id: item._id,
          namaWp: item.namaWp || "-",
          nop: item.nop || "-",
          alamatOp: item.alamatOp || "-",
          status: (item.status || "DISPOSISI").toUpperCase(),
          ...item,
        }));

        normalized.forEach((item) => {
          if (!dataByStatus[item.status]) dataByStatus[item.status] = [];
          dataByStatus[item.status].push(item);
        });

        setTasks(dataByStatus);

      } catch (err) {
        console.error("Gagal GET backend:", err);
      }
    };

    fetchData();
  }, []);

  const handleDragStart = (e, task, fromColumn) => {
    e.dataTransfer.setData("taskId", task.id);
    e.dataTransfer.setData("fromColumn", fromColumn);
  };

    const handleDrop = async (e, toColumn) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    const fromColumn = e.dataTransfer.getData("fromColumn");
    if (!taskId || !fromColumn || fromColumn === toColumn) return;

    const movedTask = tasks[fromColumn].find((t) => t.id === taskId);
    if (!movedTask) return;

    const updatedTask = { ...movedTask, status: toColumn };

    const updatedTasks = {
      ...tasks,
      [fromColumn]: tasks[fromColumn].filter((t) => t.id !== taskId),
      [toColumn]: [...tasks[toColumn], updatedTask],
    };
    console.log(updatedTasks);

    setTasks(updatedTasks);
    setDragOverCol(null);

    try {
      await fetch(`http://localhost:5001/api/pengajuans/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: toColumn }),
      });
    } catch (err) {
      console.error("Gagal update status:", err);
    }
  };

  const allowDrop = (e, colId) => {
    e.preventDefault();
    setDragOverCol(colId);
  };
  const handleDragLeave = () => setDragOverCol(null);

  useEffect(() => {
    const handleAutoScroll = (e) => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      const { clientX } = e;
      const rect = container.getBoundingClientRect();
      const scrollSpeed = 20;

      if (clientX - rect.left < 100) {
        container.scrollLeft -= scrollSpeed;
      } else if (rect.right - clientX < 100) {
        container.scrollLeft += scrollSpeed;
      }
    };
    window.addEventListener("dragover", handleAutoScroll);
    return () => window.removeEventListener("dragover", handleAutoScroll);
  }, []);

  const filteredTasks = (colId) =>
    tasks[colId].filter((task) => {
      const q = searchTerm.trim().toLowerCase();
      if (!q) return true;
      return (
        task.nama.toLowerCase().includes(q) ||
        task.nop.includes(q) ||
        task.alamat.toLowerCase().includes(q)
      );
    });

  const visibleColumns = COLUMNS.filter(
    (col) => filterColumn === "ALL" || filterColumn === col.id
  );

  const handleCardClick = (task) => setSelectedTask(task);
  const handleCloseModal = () => setSelectedTask(null);

  const handleDasarChange = (value) => {
    setSelectedTask((prev) => ({ ...prev, dasar: value }));
  };

  const scrollLeft = () => {
    if (scrollRef.current)
      scrollRef.current.scrollBy({ left: -COLUMN_WIDTH, behavior: "smooth" });
  };
  const scrollRight = () => {
    if (scrollRef.current)
      scrollRef.current.scrollBy({ left: COLUMN_WIDTH, behavior: "smooth" });
  };

  

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: "bold", mb: 3 }}>
        Kanban Board
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          justifyContent: "center",
          mb: 2,
          flexWrap: "wrap",
        }}
      >
        <TextField
          label="Cari (Nama / NOP / Alamat)"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ width: 360 }}
        />
        <TextField
          select
          label="Filter Kolom"
          size="small"
          value={filterColumn}
          onChange={(e) => setFilterColumn(e.target.value)}
          sx={{ width: 220 }}
        >
          <MenuItem value="ALL">Semua Kolom</MenuItem>
          {COLUMNS.map((col) => (
            <MenuItem key={col.id} value={col.id}>
              {col.title}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 2 }}>
        <IconButton onClick={scrollLeft} sx={{ background: "#f0f0f0" }}>
          <ArrowBackIosNew fontSize="small" />
        </IconButton>
        <IconButton onClick={scrollRight} sx={{ background: "#f0f0f0" }}>
          <ArrowForwardIos fontSize="small" />
        </IconButton>
      </Box>

      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "flex-start",
          overflowX: "auto",
          py: 1,
          px: 1,
        }}
      >
        {visibleColumns.map((col) => (
          <Box
            key={col.id}
            onDragOver={(e) => allowDrop(e, col.id)}
            onDrop={(e) => handleDrop(e, col.id)}
            onDragLeave={handleDragLeave}
            sx={{
              flex: `0 0 ${COLUMN_WIDTH}px`,
              backgroundColor: dragOverCol === col.id ? "#e3f2fd" : "#f5f5f5",
              borderRadius: 2,
              p: 2,
              boxShadow:
                dragOverCol === col.id
                  ? "0 0 12px rgba(25,118,210,0.25)"
                  : 2,
              transition: "background-color 0.15s, box-shadow 0.15s",
              height: "min(75vh, 80vh)",
              overflowY: "auto",
            }}
          >
            <Typography
              variant="subtitle1"
              align="center"
              sx={{ mb: 2, fontWeight: "bold", color: "#0d47a1" }}
            >
              {col.title}
            </Typography>

            {filteredTasks(col.id).map((task) => (
              <Card
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task, col.id)}
                onClick={() => handleCardClick(task)}
                sx={{
                  mb: 1.5,
                  cursor: "grab",
                  position: "relative",
                  "&:hover": { boxShadow: 6, transform: "scale(1.01)" },
                }}
              >
                <CardContent>
                  <Typography variant="body1" fontWeight="700">
                    {task.namaWp}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    NOP: {task.nop}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {task.alamatOp}
                  </Typography>
                </CardContent>
                {task.jenis && (
                  <Chip
                    label={task.jenis}
                    color="primary"
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      fontSize: "0.7rem",
                      fontWeight: 600,
                    }}
                  />
                )}
              </Card>
            ))}
          </Box>
        ))}
      </Box>

<Dialog open={!!selectedTask} onClose={handleCloseModal} maxWidth="sm" fullWidth>
  {selectedTask && (
    <DialogContent dividers>
      {[
        { label: "Nomor Pelayanan", key: "noPelayanan" },
        { label: "Nama Wajib Pajak", key: "namaWp" },
        { label: "Nama Pemohon", key: "namaPemohon" },
        { label: "NOP", key: "nop" },
        { label: "Alamat Objek Pajak", key: "alamatOp" },
        { label: "Tanggal Pengajuan", key: "tanggalPengajuan" },
        { label: "Nomor HP", key: "noHp" },
        { label: "Golongan Terakhir", key: "golongan"},
        { label: "Penghasilan", key: "penghasilan"},
        { label: "Ketetapan Sebelumnya", key: "ketetapanSebelumnya" },
        { label: "Ketetapan Berjalan", key: "ketetapanBerjalan" },
      ].map((field) => (
        <TextField
          key={field.key}
          margin="dense"
          label={field.label}
          name={field.key}
          value={selectedTask[field.key] || ""}
          onChange={(e) =>
            setSelectedTask((prev) => ({ ...prev, [field.key]: e.target.value }))
          }
          fullWidth
          variant="outlined"
          size="small"
        />
      ))}

      <TextField
        select
        label="Dasar"
        value={selectedTask.dasar || "Veteran"}
        onChange={(e) =>
          setSelectedTask((prev) => ({ ...prev, dasar: e.target.value }))
        }
        fullWidth
        sx={{ mt: 2 }}
      >
        {DASAR_OPTIONS.map((opt) => (
          <MenuItem key={opt} value={opt}>
            {opt}
          </MenuItem>
        ))}
      </TextField>
      {selectedTask.pdfLastCreated && (
      <Typography variant="body2" sx={{ mt: 1, color: "gray" }}>
        PDF Last Created:{" "}
        {new Date(selectedTask.pdfLastCreated).toLocaleString("id-ID")}
      </Typography>
    )}
    </DialogContent>
  )}
<DialogActions
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    px: 3,
    py: 2,
  }}
>
  <Box sx={{ display: "flex", gap: 1 }}>
  <Button 
  onClick={() => {
    const options = getTemplateOptionsForTask(selectedTask);
    setTemplateOptions(options);
    setTemplateModalOpen(true);
  }}
  color="primary"
  variant="contained"
  sx={{
    backgroundColor: "#1976d2",
    "&:hover": { backgroundColor: "#115293" },
    textTransform: "none",
  }}
>
  GENERATE DOCUMENT
</Button>
  <Button
    color="secondary"
    variant="outlined"
    onClick={() => setArsipModalOpen(true)}
  >
    ARSIP
  </Button>
  </Box>
  
  <Box sx={{ display: "flex", gap: 1 }}>
  <Button
    color="error"
    variant="outlined"
    onClick={async () => {
      if (
        window.confirm(
          `Yakin ingin menghapus berkas "${selectedTask.namaWp}"?`
        )
      ) {
        try {
          await fetch(`http://localhost:5001/api/pengajuans/${selectedTask.id}`, {
            method: "DELETE",
          });

          const foundCol = Object.keys(tasks).find((col) =>
            tasks[col].some((t) => t.id === selectedTask.id)
          );

          if (foundCol) {
            const updated = {
              ...tasks,
              [foundCol]: tasks[foundCol].filter(
                (t) => t.id !== selectedTask.id
              ),
            };
            setTasks(updated);
            localStorage.setItem("formData", JSON.stringify(updated));
          }

          setSelectedTask(null);
        } catch (err) {
          console.error("Gagal hapus berkas:", err);
          alert("Gagal menghapus berkas");
        }
      }
    }}
  >
    Hapus
  </Button>

  <Button
    variant="contained"
    color="primary"
    onClick={async () => {
      const foundCol = Object.keys(tasks).find((col) =>
        tasks[col].some((t) => t.id === selectedTask.id)
      );

      if (!foundCol) return;

      try {
        await fetch(`http://localhost:5001/api/pengajuans/${selectedTask.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(selectedTask),
        });

        const updated = {
          ...tasks,
          [foundCol]: tasks[foundCol].map((t) =>
            t.id === selectedTask.id ? selectedTask : t
          ),
        };
        setTasks(updated);

        localStorage.setItem("formData", JSON.stringify(updated));

        setSelectedTask(null);
      } catch (err) {
        console.error("Gagal menyimpan perubahan:", err);
        alert("Gagal menyimpan perubahan");
      }
    }}
  >
    Simpan Perubahan
  </Button>

    <Button onClick={handleCloseModal} variant="outlined">
      Tutup
    </Button>
  </Box>
</DialogActions>

</Dialog>
<Dialog
  open={templateModalOpen}
  onClose={() => setTemplateModalOpen(false)}
  maxWidth="xs"
  fullWidth
>
  <DialogTitle>Pilih Template Dokumen</DialogTitle>
  <DialogContent dividers>
    {templateOptions.map((opt, index) => (
      <Button
        key={index}
        fullWidth
        sx={{
          my: 1,
          textTransform: "none",
          justifyContent: "flex-start",
        }}
        variant="outlined"
        onClick={() => {
          
          generatePDF({ ...selectedTask, selectedTemplate: opt.file });

          const updated = {
            ...selectedTask,
            pdfLastCreated: new Date().toISOString(),
          };
          setSelectedTask(updated);

          const foundCol = Object.keys(tasks).find((col) =>
            tasks[col].some((t) => t.id === selectedTask.id)
          );
          if (foundCol) {
            const updatedTasks = {
              ...tasks,
              [foundCol]: tasks[foundCol].map((t) =>
                t.id === selectedTask.id ? updated : t
              ),
            };
            setTasks(updatedTasks);
            localStorage.setItem(
              "formData",
              JSON.stringify(Object.values(updatedTasks).flat())
            );
          }

          setTemplateModalOpen(false);
        }}
      >
        {opt.label}
      </Button>
    ))}
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setTemplateModalOpen(false)}>Batal</Button>
  </DialogActions>
</Dialog>

<Dialog
  open={arsipModalOpen}
  onClose={() => setArsipModalOpen(false)}
  maxWidth="sm"
  fullWidth
>

<DialogTitle>Arsip Berkas</DialogTitle>
  <DialogContent dividers>
    <Typography variant="body2" sx={{ mb: 2 }}>
      Upload arsip digital untuk berkas ini (PDF, gambar, ZIP, dll).
    </Typography>

  <input
    type="file"
    accept="application/pdf,image/*,.zip,.rar"
    onChange={(e) => {
      const file = e.target.files[0];
      if (file) setUploadedFile(file);
    }}
  />

  {uploadedFile && (
    <Typography variant="body2" sx={{ mb: 1, color: "gray" }}>
      File siap di-upload: {uploadedFile.name}
    </Typography>
  )}


  {selectedTask?.arsip && (
    <Box sx={{ mt: 2 }}>
      <Typography variant="body2" sx={{ mb: 1 }}>
        Arsip tersimpan:
      </Typography>
      <Button
        variant="outlined"
        onClick={() => {
          window.open(`http://localhost:5001/api/pengajuans/${selectedTask.id}/arsip/download`);
        }}
      >
        Download {selectedTask.arsip.name}
      </Button>
    </Box>
  )}
</DialogContent>

<DialogActions>
  <Button onClick={() => setArsipModalOpen(false)}>Batal</Button>
<Button
  variant="contained"
  color="primary"
  disabled={!uploadedFile}
  onClick={async () => {
    if (!uploadedFile) return;

    const formData = new FormData();
    formData.append("arsip", uploadedFile);

    try {
      const res = await fetch(
        `http://localhost:5001/api/pengajuans/${selectedTask.id}/arsip`,
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await res.json();
      console.log("Upload sukses:", data);

      const foundCol = Object.keys(tasks).find((col) =>
        tasks[col].some((t) => t.id === selectedTask.id)
      );
      if (foundCol) {
        const updatedTasks = {
          ...tasks,
          [foundCol]: tasks[foundCol].map((t) =>
            t.id === selectedTask.id ? { ...t, arsip: data.data.arsip } : t
          ),
        };
        setTasks(updatedTasks);
      }

      setUploadedFile(null);
      setArsipModalOpen(false);
    } catch (err) {
      console.error("Gagal upload arsip:", err);
      alert("Upload arsip gagal");
    }
  }}
>
  Simpan Arsip
</Button>

</DialogActions>
</Dialog>

    </Box>
  );
}
