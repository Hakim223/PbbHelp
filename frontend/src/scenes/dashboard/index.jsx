import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { tokens } from "../../theme";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ArticleIcon from '@mui/icons-material/ArticleOutlined';
import Header from "../../components/Header";
import StatBox from "../../components/StatBox";

// Mock data hardcode untuk dashboard PBB
const mockTransactions = [
  { txId: "BA-001", user: "Anil Kumar Mishra", date: "2025-10-30" },
  { txId: "BA-002", user: "Siti Aminah", date: "2025-10-30" },
  { txId: "BA-003", user: "Budi Santoso", date: "2025-10-29" },
  { txId: "BA-004", user: "Rina Dewi", date: "2025-10-28" },
];

// Data aktivitas permohonan per hari
const mockDashboardData = [
  { day: "Sen", newRequests: 5, completedRequests: 2 },
  { day: "Sel", newRequests: 8, completedRequests: 6 },
  { day: "Rab", newRequests: 6, completedRequests: 5 },
  { day: "Kam", newRequests: 10, completedRequests: 7 },
  { day: "Jum", newRequests: 7, completedRequests: 4 },
  { day: "Sab", newRequests: 4, completedRequests: 3 },
  { day: "Min", newRequests: 3, completedRequests: 2 },
];

const Dashboard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Hitung jumlah permohonan baru hari ini
  const today = "2025-10-30"; // Contoh tanggal
  const newToday = mockTransactions.filter(tx => tx.date === today).length;

  // Hitung jumlah berkas selesai (contoh: berkas status selesai hardcode)
  const completedBerkas = 7; // bisa diganti sesuai database

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Selamat datang di dashboard SIPERJAKA!" />
      </Box>

      <Box
        display="grid"
        gridTemplateColumns={isMobile ? "repeat(2, 1fr)" : "repeat(12, 1fr)"}
        gridAutoRows="140px"
        gap="20px"
      >
        <Box gridColumn={isMobile ? "span 5" : "span 3"} backgroundColor={colors.primary[400]} display="flex" alignItems="center" justifyContent="center">
          <StatBox title="344" subtitle="Status Berkas Pengajuan PBB" progress="1" icon={<ArticleIcon sx={{ color: colors.primary[1000], fontSize: "26px" }} />} />
        </Box>
        <Box gridColumn="span 5" backgroundColor={colors.primary[400]} display="flex" alignItems="center" justifyContent="center">
          <StatBox title={newToday} subtitle="Permohonan Baru Hari Ini" progress="1" icon={<PointOfSaleIcon sx={{ color: colors.primary[1000], fontSize: "26px" }} />} />
        </Box>
        <Box gridColumn={isMobile ? "span 5" : "span 3"} backgroundColor={colors.primary[400]} display="flex" alignItems="center" justifyContent="center">
          <StatBox title={completedBerkas} subtitle="Berkas Sudah Selesai" progress="1" icon={<EmailIcon sx={{ color: colors.primary[1000], fontSize: "26px" }} />} />
        </Box>

        <Box gridColumn={isMobile ? "span 5" : "span 8"} gridRow="span 2" backgroundColor={colors.primary[400]} p="20px">
          <Typography variant="h5" fontWeight="600" color={colors.grey[100]} mb="10px">
            Aktivitas Pengajuan PBB Mingguan
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockDashboardData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.primary[500]} />
              <XAxis dataKey="day" stroke={colors.grey[100]} />
              <YAxis stroke={colors.grey[100]} />
              <Tooltip contentStyle={{ backgroundColor: colors.primary[400], border: "none", color: colors.grey[100] }} />
              <Line type="monotone" dataKey="newRequests" stroke={colors.greenAccent[500]} strokeWidth={3} dot={{ r: 4 }} name="Permohonan Baru" />
              <Line type="monotone" dataKey="completedRequests" stroke={colors.blueAccent[500]} strokeWidth={3} dot={{ r: 4 }} name="Berkas Selesai" />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        <Box gridColumn={isMobile ? "span 5" : "span 4"} gridRow="span 2" backgroundColor={colors.primary[400]} overflow="auto">
          <Box display="flex" justifyContent="space-between" alignItems="center" borderBottom={`4px solid ${colors.primary[500]}`} p="15px">
            <Typography color={colors.grey[100]} variant="h5" fontWeight="600">
              Berita Acara Pengajuan Terbaru
            </Typography>
          </Box>
          {mockTransactions.map((transaction, i) => (
            <Box key={`${transaction.txId}-${i}`} display="flex" justifyContent="space-between" alignItems="center" borderBottom={`4px solid ${colors.primary[500]}`} p="15px">
              <Box>
                <Typography color={colors.primary[1000]} variant="h5" fontWeight="600">
                  {transaction.txId}
                </Typography>
                <Typography color={colors.grey[100]}>
                  {transaction.user}
                </Typography>
              </Box>
              <Box color={colors.grey[100]}>{transaction.date}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
