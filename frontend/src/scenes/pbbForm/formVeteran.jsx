import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Numbers, Home, Person, Phone, CalendarToday } from "@mui/icons-material";
import axios from "axios";

const FormVeteran = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = async (values, { resetForm }) => {
    try {
      const payload = {
        ...values,
        jenis: "Veteran",
      };

      await axios.post("http://localhost:5001/api/pengajuans", payload);

      alert("Data berhasil disimpan!");
      resetForm();
    } catch (error) {
      console.error("Gagal menyimpan:", error);
      alert("Terjadi kesalahan saat menyimpan data.");
    }
  };

  return (
    <Box m="20px">
      <Typography variant="h4" gutterBottom>
        FORM KERINGANAN PBB-P2 - VETERAN
      </Typography>

      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={formSchema}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap="20px"
              gridTemplateColumns="repeat(4, minmax(0, 1fr))"
              sx={{
                "& > div": { gridColumn: isNonMobile ? undefined : "span 4" },
              }}
            >
              <TextField
                fullWidth
                variant="filled"
                label="Nomor Pelayanan"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.noPelayanan}
                name="noPelayanan"
                error={!!touched.noPelayanan && !!errors.noPelayanan}
                helperText={touched.noPelayanan && errors.noPelayanan}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Nomor Objek Pajak (NOP)"
                name="nop"
                value={values.nop}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.nop && !!errors.nop}
                helperText={touched.nop && errors.nop}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Nama Wajib Pajak"
                name="namaWp"
                value={values.namaWp}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.namaWp && !!errors.namaWp}
                helperText={touched.namaWp && errors.namaWp}
                sx={{ gridColumn: "span 4" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Nama Pemohon / Kuasa"
                name="namaPemohon"
                value={values.namaPemohon}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.namaPemohon && !!errors.namaPemohon}
                helperText={touched.namaPemohon && errors.namaPemohon}
                sx={{ gridColumn: "span 4" }}
              />

              <TextField
                fullWidth
                type="date"
                variant="filled"
                label="Tanggal Pengajuan"
                name="tanggalPengajuan"
                value={values.tanggalPengajuan}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.tanggalPengajuan && !!errors.tanggalPengajuan}
                helperText={touched.tanggalPengajuan && errors.tanggalPengajuan}
                sx={{ gridColumn: "span 2" }}
                InputLabelProps={{ shrink: true }}
              />

              <TextField
                fullWidth
                multiline
                variant="filled"
                label="Alamat Objek Pajak"
                name="alamatOp"
                value={values.alamatOp}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.alamatOp && !!errors.alamatOp}
                helperText={touched.alamatOp && errors.alamatOp}
                sx={{ gridColumn: "span 4" }}
              />

              <FormControl
                fullWidth
                variant="filled"
                sx={{ gridColumn: "span 2" }}
                error={!!touched.statusVeteran && !!errors.statusVeteran}
              >
                <InputLabel id="statusVeteran-label">Status Veteran</InputLabel>
                <Select
                  labelId="statusVeteran-label"
                  name="statusVeteran"
                  value={values.statusVeteran}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <MenuItem value="veteran">Veteran Sendiri</MenuItem>
                  <MenuItem value="janda">Janda/Duda Veteran</MenuItem>
                </Select>
                <FormHelperText>
                  {touched.statusVeteran && errors.statusVeteran}
                </FormHelperText>
              </FormControl>

              <TextField
                fullWidth
                variant="filled"
                label="Nama Veteran"
                name="namaVeteran"
                value={values.namaVeteran}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.namaVeteran && !!errors.namaVeteran}
                helperText={touched.namaVeteran && errors.namaVeteran}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Nomor SK Pengakuan Veteran"
                name="skVeteran"
                value={values.skVeteran}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.skVeteran && !!errors.skVeteran}
                helperText={touched.skVeteran && errors.skVeteran}
                sx={{ gridColumn: "span 2" }}
              />

              <FormControl
                fullWidth
                variant="filled"
                sx={{ gridColumn: "span 2" }}
                error={!!touched.statusPbbSebelumnya && !!errors.statusPbbSebelumnya}
              >
                <InputLabel id="statusPbbSebelumnya-label">
                  Status PBB Tahun Sebelumnya
                </InputLabel>
                <Select
                  labelId="statusPbbSebelumnya-label"
                  name="statusPbbSebelumnya"
                  value={values.statusPbbSebelumnya}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <MenuItem value="lunas">Lunas</MenuItem>
                  <MenuItem value="belum">Belum Lunas</MenuItem>
                </Select>
                <FormHelperText>
                  {touched.statusPbbSebelumnya && errors.statusPbbSebelumnya}
                </FormHelperText>
              </FormControl>

              <TextField
                fullWidth
                variant="filled"
                label="Nomor HP"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.noHp}
                name="noHp"
                error={!!touched.noHp && !!errors.noHp}
                helperText={touched.noHp && errors.noHp}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Permohonan Keringanan (%)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.persentaseKeringanan}
                name="persentaseKeringanan"
                error={
                  !!touched.persentaseKeringanan && !!errors.persentaseKeringanan
                }
                helperText={
                  touched.persentaseKeringanan && errors.persentaseKeringanan
                }
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Ketetapan Tahun Sebelumnya"
                name="ketetapanSebelumnya"
                value={values.ketetapanSebelumnya}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.ketetapanSebelumnya && !!errors.ketetapanSebelumnya}
                helperText={touched.ketetapanSebelumnya && errors.ketetapanSebelumnya}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Ketetapan Tahun Berjalan"
                name="ketetapanBerjalan"
                value={values.ketetapanBerjalan}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.ketetapanBerjalan && !!errors.ketetapanBerjalan}
                helperText={touched.ketetapanBerjalan && errors.ketetapanBerjalan}
                sx={{ gridColumn: "span 2" }}
              />
            </Box>

            <Box display="flex" justifyContent="end" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Simpan Permohonan
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

const formSchema = yup.object().shape({
  noPelayanan: yup.string().required("Wajib diisi"),
  nop: yup.string().required("Wajib diisi"),
  namaWp: yup.string().required("Wajib diisi"),
  namaPemohon: yup.string().required("Wajib diisi"),
  tanggalPengajuan: yup.date().required("Wajib diisi"),
  alamatOp: yup.string().required("Wajib diisi"),
  statusVeteran: yup.string().required("Wajib dipilih"),
  namaVeteran: yup.string().required("Wajib diisi"),
  skVeteran: yup.string().required("Wajib diisi"),
  statusPbbSebelumnya: yup.string().required("Wajib dipilih"),
  noHp: yup.string().required("Wajib diisi"),
  persentaseKeringanan: yup.string().required("Wajib diisi"),
  ketetapanSebelumnya: yup.string().required("Wajib diisi"),
  ketetapanBerjalan: yup.string().required("Wajib diisi"),
});

const initialValues = {
  noPelayanan: "",
  nop: "",
  namaWp: "",
  namaPemohon: "",
  tanggalPengajuan: "",
  alamatOp: "",
  statusVeteran: "",
  namaVeteran: "",
  skVeteran: "",
  statusPbbSebelumnya: "",
  noHp: "",
  persentaseKeringanan: "",
  ketetapanSebelumnya: "",
  ketetapanBerjalan: "",
};

export default FormVeteran;
