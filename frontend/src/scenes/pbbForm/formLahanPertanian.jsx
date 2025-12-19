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
import { useState } from "react";
import axios from "axios";

const FormLahanPertanian = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [isKolektif, setIsKolektif] = useState(false);

  const handleFormSubmit = async (values, { resetForm }) => {
    try {
      const payload = {
        ...values,
        jenis: "Lahan Pertanian",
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
      <h2>Form Pengurangan PBB - Lahan Pertanian</h2>

      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={lahanSchema}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
          setFieldValue,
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
                name="noPelayanan"
                value={values.noPelayanan}
                onChange={handleChange}
                onBlur={handleBlur}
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
                sx={{ gridColumn: "span 2" }}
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
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                type="date"
                variant="filled"
                label="Tanggal Pengajuan"
                name="tanggalPengajuan"
                InputLabelProps={{ shrink: true }}
                value={values.tanggalPengajuan}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.tanggalPengajuan && !!errors.tanggalPengajuan}
                helperText={touched.tanggalPengajuan && errors.tanggalPengajuan}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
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

              <TextField
                fullWidth
                type="number"
                variant="filled"
                label="Luas Tanah (m²)"
                name="luasTanah"
                value={values.luasTanah}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.luasTanah && !!errors.luasTanah}
                helperText={touched.luasTanah && errors.luasTanah}
                sx={{ gridColumn: "span 2" }}
              />

              <FormControl
                fullWidth
                variant="filled"
                error={!!touched.kolektif && !!errors.kolektif}
                sx={{ gridColumn: "span 2" }}
              >
                <InputLabel id="kolektif-label">Kolektif?</InputLabel>
                <Select
                  labelId="kolektif-label"
                  name="kolektif"
                  value={values.kolektif}
                  onChange={(e) => {
                    handleChange(e);
                    setIsKolektif(e.target.value === "ya");
                    if (e.target.value === "tidak") {
                      setFieldValue("nomorSkKolektif", "");
                    }
                  }}
                  onBlur={handleBlur}
                >
                  <MenuItem value="ya">Ya</MenuItem>
                  <MenuItem value="tidak">Tidak</MenuItem>
                </Select>
                <FormHelperText>
                  {touched.kolektif && errors.kolektif}
                </FormHelperText>
              </FormControl>

              {isKolektif && (
                <TextField
                  fullWidth
                  variant="filled"
                  label="Nomor SK Kolektif"
                  name="nomorSkKolektif"
                  value={values.nomorSkKolektif}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!touched.nomorSkKolektif && !!errors.nomorSkKolektif}
                  helperText={
                    touched.nomorSkKolektif && errors.nomorSkKolektif
                  }
                  sx={{ gridColumn: "span 2" }}
                />
              )}

              <FormControl
                fullWidth
                variant="filled"
                error={
                  !!touched.statusPbbSebelumnya &&
                  !!errors.statusPbbSebelumnya
                }
                sx={{ gridColumn: "span 2" }}
              >
                <InputLabel id="status-pbb-label">
                  Status PBB Tahun Sebelumnya
                </InputLabel>
                <Select
                  labelId="status-pbb-label"
                  name="statusPbbSebelumnya"
                  value={values.statusPbbSebelumnya}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <MenuItem value="lunas">Lunas</MenuItem>
                  <MenuItem value="belum">Belum Lunas</MenuItem>
                </Select>
                <FormHelperText>
                  {touched.statusPbbSebelumnya &&
                    errors.statusPbbSebelumnya}
                </FormHelperText>
              </FormControl>

              <TextField
                fullWidth
                variant="filled"
                label="Nomor HP"
                name="noHp"
                value={values.noHp}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!touched.noHp && !!errors.noHp}
                helperText={touched.noHp && errors.noHp}
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                type="number"
                variant="filled"
                label="Permohonan Keringanan (%)"
                name="persentaseKeringanan"
                value={values.persentaseKeringanan}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  !!touched.persentaseKeringanan &&
                  !!errors.persentaseKeringanan
                }
                helperText={
                  touched.persentaseKeringanan &&
                  errors.persentaseKeringanan
                }
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                type="number"
                variant="filled"
                label="Ketetapan Tahun Sebelumnya"
                name="ketetapanSebelumnya"
                value={values.ketetapanSebelumnya}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  !!touched.ketetapanSebelumnya &&
                  !!errors.ketetapanSebelumnya
                }
                helperText={
                  touched.ketetapanSebelumnya && errors.ketetapanSebelumnya
                }
                sx={{ gridColumn: "span 2" }}
              />

              <TextField
                fullWidth
                type="number"
                variant="filled"
                label="Ketetapan Tahun Berjalan"
                name="ketetapanBerjalan"
                value={values.ketetapanBerjalan}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  !!touched.ketetapanBerjalan && !!errors.ketetapanBerjalan
                }
                helperText={
                  touched.ketetapanBerjalan && errors.ketetapanBerjalan
                }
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

const lahanSchema = yup.object().shape({
  noPelayanan: yup.string().required("Wajib diisi"),
  nop: yup.string().required("Wajib diisi"),
  namaWp: yup.string().required("Wajib diisi"),
  namaPemohon: yup.string().required("Wajib diisi"),
  tanggalPengajuan: yup.date().required("Wajib diisi"),
  alamatOp: yup.string().required("Wajib diisi"),
  luasTanah: yup.number().required("Wajib diisi").min(1, "Minimal 1 m²"),
  kolektif: yup.string().required("Pilih Ya atau Tidak"),
  nomorSkKolektif: yup.string().when("kolektif", {
    is: "ya",
    then: (schema) => schema.required("Nomor SK Kolektif wajib diisi"),
    otherwise: (schema) => schema.notRequired(),
  }),
  statusPbbSebelumnya: yup.string().required("Wajib diisi"),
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
  luasTanah: "",
  kolektif: "",
  nomorSkKolektif: "",
  statusPbbSebelumnya: "",
  noHp: "",
  persentaseKeringanan: "",
  ketetapanSebelumnya: "",
  ketetapanBerjalan: "",
};

export default FormLahanPertanian;
