import { useParams } from "react-router-dom";
import FormVeteran from "./formVeteran";
import FormPensiunan from "./formPensiunan";
import FormLahanPertanian from "./formLahanPertanian";
import FormMBR from "./formMBR";
import FormCagarBudaya from "./formCagarBudaya";
import FormBadan from "./formBadan";
import FormPerguruanTinggiSwasta from "./formPerguruanTinggiSwasta";

const FormKeringananPBB = () => {
  const { kategori } = useParams();

  return (
    <div>
      {kategori === "veteran" && <FormVeteran />}
      {kategori === "pensiunan" && <FormPensiunan />}
      {kategori === "pertanian" && <FormLahanPertanian />}
      {kategori === "mbr" && <FormMBR />}
      {kategori === "cagar" && <FormCagarBudaya />}
      {kategori === "badan" && <FormBadan />}
      {kategori === "pts" && <FormPerguruanTinggiSwasta />}
    </div>
  );
};

export default FormKeringananPBB;
