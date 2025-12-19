import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import axios from "axios";

const FormPensiunan = ({ onSubmit }) => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = async (values, { resetForm }) => {
    try {
      const payload = {
        ...values,
        jenis: "Pensiunan",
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
      <h2>Form Pengurangan PBB - Pensiunan</h2>

      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={pensiunanSchema}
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
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.nop}
                name="nop"
                error={!!touched.nop && !!errors.nop}
                helperText={touched.nop && errors.nop}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Nama Wajib Pajak"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.namaWp}
                name="namaWp"
                error={!!touched.namaWp && !!errors.namaWp}
                helperText={touched.namaWp && errors.namaWp}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Nama Pemohon / Kuasa"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.namaPemohon}
                name="namaPemohon"
                error={!!touched.namaPemohon && !!errors.namaPemohon}
                helperText={touched.namaPemohon && errors.namaPemohon}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="date"
                label="Tanggal Pengajuan"
                InputLabelProps={{ shrink: true }}
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.tanggalPengajuan}
                name="tanggalPengajuan"
                error={!!touched.tanggalPengajuan && !!errors.tanggalPengajuan}
                helperText={touched.tanggalPengajuan && errors.tanggalPengajuan}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                label="Alamat Objek Pajak"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.alamatOp}
                name="alamatOp"
                error={!!touched.alamatOp && !!errors.alamatOp}
                helperText={touched.alamatOp && errors.alamatOp}
                sx={{ gridColumn: "span 4" }}
              />

              <FormControl
                fullWidth
                variant="filled"
                error={!!touched.jenisPensiunan && !!errors.jenisPensiunan}
                sx={{ gridColumn: "span 2" }}
              >
                <InputLabel id="jenis-pensiunan-label">
                  Jenis Pensiunan
                </InputLabel>
                <Select
                  labelId="jenis-pensiunan-label"
                  id="jenisPensiunan"
                  name="jenisPensiunan"
                  value={values.jenisPensiunan}
                  onBlur={handleBlur}
                  onChange={handleChange}
                >
                  <MenuItem value="pns">PNS</MenuItem>
                  <MenuItem value="bumn">BUMN</MenuItem>
                  <MenuItem value="bumd">BUMD</MenuItem>
                  <MenuItem value="tni">TNI</MenuItem>
                  <MenuItem value="polri">Polri</MenuItem>
                </Select>
                {touched.jenisPensiunan && errors.jenisPensiunan && (
                  <FormHelperText>{errors.jenisPensiunan}</FormHelperText>
                )}
              </FormControl>

              <TextField
                fullWidth
                variant="filled"
                label="Nomor SK Pensiun"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.nomorSkPensiun}
                name="nomorSkPensiun"
                error={!!touched.nomorSkPensiun && !!errors.nomorSkPensiun}
                helperText={touched.nomorSkPensiun && errors.nomorSkPensiun}
                sx={{ gridColumn: "span 2" }}
              />

              <FormControl
                fullWidth
                variant="filled"
                error={!!touched.golongan && !!errors.golongan}
                sx={{ gridColumn: "span 2" }}
              >
                <InputLabel id="golongan-label">Golongan PNS</InputLabel>
                <Select
                  labelId="golongan-label"
                  id="golongan"
                  name="golongan"
                  value={values.golongan}
                  onBlur={handleBlur}
                  onChange={handleChange}
                >
                  <MenuItem value="I">Golongan I</MenuItem>
                  <MenuItem value="II">Golongan II</MenuItem>
                  <MenuItem value="III">Golongan III</MenuItem>
                  <MenuItem value="IV">Golongan IV</MenuItem>
                </Select>
                {touched.golongan && errors.golongan && (
                  <FormHelperText>{errors.golongan}</FormHelperText>
                )}
              </FormControl>

              <TextField
                fullWidth
                variant="filled"
                label="Penghasilan Pensiunan"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.penghasilan}
                name="penghasilan"
                error={!!touched.penghasilan && !!errors.penghasilan}
                helperText={touched.penghasilan && errors.penghasilan}
                sx={{ gridColumn: "span 2" }}
              />

              <FormControl
                fullWidth
                variant="filled"
                error={!!touched.statusPbbSebelumnya && !!errors.statusPbbSebelumnya}
                sx={{ gridColumn: "span 2" }}
              >
                <InputLabel id="status-pbb-label">
                  Status PBB Tahun Sebelumnya
                </InputLabel>
                <Select
                  labelId="status-pbb-label"
                  id="statusPbbSebelumnya"
                  name="statusPbbSebelumnya"
                  value={values.statusPbbSebelumnya}
                  onBlur={handleBlur}
                  onChange={handleChange}
                >
                  <MenuItem value="lunas">Lunas</MenuItem>
                  <MenuItem value="belum">Belum Lunas</MenuItem>
                </Select>
                {touched.statusPbbSebelumnya && errors.statusPbbSebelumnya && (
                  <FormHelperText>{errors.statusPbbSebelumnya}</FormHelperText>
                )}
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
                error={!!touched.persentaseKeringanan && !!errors.persentaseKeringanan}
                helperText={touched.persentaseKeringanan && errors.persentaseKeringanan}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Ketetapan Tahun Sebelumnya"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.ketetapanSebelumnya}
                name="ketetapanSebelumnya"
                error={!!touched.ketetapanSebelumnya && !!errors.ketetapanSebelumnya}
                helperText={touched.ketetapanSebelumnya && errors.ketetapanSebelumnya}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Ketetapan Tahun Berjalan"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.ketetapanBerjalan}
                name="ketetapanBerjalan"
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

const pensiunanSchema = yup.object().shape({
  noPelayanan: yup.string().required("Wajib diisi"),
  nop: yup.string().required("Wajib diisi"),
  namaWp: yup.string().required("Wajib diisi"),
  namaPemohon: yup.string().required("Wajib diisi"),
  tanggalPengajuan: yup.date().required("Wajib diisi"),
  alamatOp: yup.string().required("Wajib diisi"),
  jenisPensiunan: yup
    .string()
    .oneOf(["pns", "bumn", "bumd", "tni", "polri"], "Jenis tidak valid")
    .required("Wajib diisi"),
  nomorSkPensiun: yup.string().required("Wajib diisi"),
  golongan: yup
    .string()
    .oneOf(["I", "II", "III", "IV"], "Golongan tidak valid")
    .required("Wajib diisi"),
  penghasilan: yup.string().required("Wajib diisi"),
  statusPbbSebelumnya: yup
    .string()
    .oneOf(["lunas", "belum"], "Status tidak valid")
    .required("Wajib diisi"),
  noHp: yup.string().required("Wajib diisi"),
  persentaseKeringanan: yup
    .number()
    .required("Wajib diisi")
    .min(0)
    .max(100, "Maksimal 100%"),
  ketetapanSebelumnya: yup.number().required("Wajib diisi").min(0),
  ketetapanBerjalan: yup.number().required("Wajib diisi").min(0),
});

const initialValues = {
  noPelayanan: "",
  nop: "",
  namaWp: "",
  namaPemohon: "",
  tanggalPengajuan: "",
  alamatOp: "",
  jenisPensiunan: "",
  nomorSkPensiun: "",
  golongan: "",
  penghasilan: "",
  statusPbbSebelumnya: "",
  noHp: "",
  persentaseKeringanan: "",
  ketetapanSebelumnya: "",
  ketetapanBerjalan: "",
};

export default FormPensiunan;
