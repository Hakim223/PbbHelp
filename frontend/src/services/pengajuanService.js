const API_URL = "http://localhost:5001/api/pengajuans";

export const kirimPengajuan = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getPengajuans = async () => {
  const res = await fetch(API_URL);
  return res.json();
};
