import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardActionArea,
  CardContent,
  TextField,
  Button,
} from "@mui/material";
import {
  MilitaryTech,
  Elderly,
  Agriculture,
  People,
  TrendingUp,
  AccountBalance,
  Business,
  School,
} from "@mui/icons-material";

const kategoriList = [
  { id: "veteran", label: "Veteran", icon: <MilitaryTech fontSize="large" /> },
  { id: "pensiunan", label: "Pensiunan", icon: <Elderly fontSize="large" /> },
  { id: "pertanian", label: "Lahan Pertanian", icon: <Agriculture fontSize="large" /> },
  { id: "mbr", label: "Masyarakat Berpenghasilan Rendah (MBR)", icon: <People fontSize="large" /> },
  // { id: "njop", label: "Peningkatan NJOP", icon: <TrendingUp fontSize="large" /> },
  { id: "cagar", label: "Cagar Budaya", icon: <AccountBalance fontSize="large" /> },
  { id: "badan", label: "Badan", icon: <Business fontSize="large" /> },
  { id: "pts", label: "Perguruan Tinggi Swasta", icon: <School fontSize="large" /> },
];

const PilihKategori = () => {
    const navigate = useNavigate();
  const handleClick = (kategori) => {
    navigate(`/formpbb/${kategori}`);
  }


  return (
    <Box m="20px">
      <Typography variant="h4" gutterBottom align="center">
        Pilih Kategori Pengurangan PBB Anda
      </Typography>
      <Grid container spacing={3} mt={2}>
        {kategoriList.map((kategori) => (
          <Grid item xs={12} sm={6} md={3} key={kategori.id}>
            <Card>
              <CardActionArea onClick={() => handleClick(kategori.id)}>
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  p={3}
                >
                  {kategori.icon}
                  <CardContent>
                    <Typography variant="body1" align="center">
                      {kategori.label}
                    </Typography>
                  </CardContent>
                </Box>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PilihKategori;
