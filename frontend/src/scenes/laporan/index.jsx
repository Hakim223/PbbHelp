import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Button,
} from "@mui/material";
import { SaveAlt } from "@mui/icons-material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function LaporanRekapitulasiTahunan() {
  const [data, setData] = useState([]);
  const [rekap, setRekap] = useState({
    total: 0,
    dikabulkan: 0,
    ditolak: 0,
    proses: 0,
    totalKetetapan: 0,
  });
  const [perDasar, setPerDasar] = useState([]);

useEffect(() => {
  const fetchData = async () => {
    try {
      const tahun = 2025;
      const res = await fetch(`http://localhost:5001/api/pengajuans/laporan/${tahun}`);
      const data = await res.json();

      setRekap({
        total: data.total,
        dikabulkan: data.dikabulkan,
        ditolak: data.ditolak,
        proses: data.proses,
        totalKetetapan: data.totalKetetapan,
      });
      setPerDasar(data.perDasar);
    } catch (err) {
      console.error("Gagal memuat laporan:", err);
    }
  };

  fetchData();
}, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: "bold", mb: 3 }}>
        Laporan Rekapitulasi Tahunan 2025
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#e3f2fd" }}>
            <CardContent>
              <Typography variant="subtitle2">Total Berkas Masuk</Typography>
              <Typography variant="h5" fontWeight={700}>
                {rekap.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#e8f5e9" }}>
            <CardContent>
              <Typography variant="subtitle2">Dikabulkan (SK)</Typography>
              <Typography variant="h5" fontWeight={700}>
                {rekap.dikabulkan}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#ffebee" }}>
            <CardContent>
              <Typography variant="subtitle2">Ditolak (Surat Jawaban)</Typography>
              <Typography variant="h5" fontWeight={700}>
                {rekap.ditolak}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#fffde7" }}>
            <CardContent>
              <Typography variant="subtitle2">Masih Proses</Typography>
              <Typography variant="h5" fontWeight={700}>
                {rekap.proses}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle2">Total Ketetapan PBB Diajukan</Typography>
          <Typography variant="h6" fontWeight={700}>
            Rp {rekap.totalKetetapan.toLocaleString("id-ID")}
          </Typography>
        </CardContent>
      </Card>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6" sx={{ mb: 2 }}>
        Rekapitulasi Berdasarkan Dasar Keringanan
      </Typography>

      <Box sx={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={perDasar}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dasar" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="jumlah" fill="#1976d2" />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<SaveAlt />}
          onClick={() => window.print()}
        >
          Export PDF
        </Button>
      </Box>
    </Box>
  );
}
