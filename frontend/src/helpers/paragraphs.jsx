export const getParagraphsByDasar = (task, height) => {
    const formattedPenghasilan = `Rp ${Number(task.penghasilan || 0).toLocaleString("id-ID")}`;
    const formattedKetetapanBerjalan = `Rp ${Number(task.ketetapanBerjalan || 0).toLocaleString("id-ID")}`;
    const templateName = task.selectedTemplate?.split("/").pop()?.replace(".pdf", "") || "default";

    const layoutByTemplate = {
    draftTelaahMax50LahanPertanian1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 360.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 462.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50LahanPertanian2: {
      namaWp: { x: 177, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax25LahanPertanian1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 360.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 462.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax25LahanPertanian2: {
      namaWp: { x: 177, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax10MBR1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax10MBR2: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 490.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax25MBR1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax25MBR2: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 490.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50MBR1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50MBR2: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 490.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Badan1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 273.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 462.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Badan2: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Badan3: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 287.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 316.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Badan4: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 287.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 316.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 404.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 491.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Cagar1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 273.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Cagar2: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 491.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Cagar3: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 287.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 316.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 491.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Cagar4: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 287.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 316.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 404.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 505.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Perguruan1: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 273.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 374.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 462.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Perguruan2: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 274, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 301.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Perguruan3: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 287.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 316.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 388.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 476.5, maxWidth: 370, fontName: "Times-Roman" },
    },
    draftTelaahMax50Perguruan4: {
      namaWp: { x: 137, y: height - 213.5, maxWidth: 370, fontName: "Times-Bold" },
      body1: { x: 204, y: height - 287.5, maxWidth: 370, fontName: "Times-Roman" },
      body2: { x: 204, y: height - 244.5, maxWidth: 370, fontName: "Times-Roman" },
      body3: { x: 214, y: height - 316.5, maxWidth: 370, fontName: "Times-Roman" },
      body4: { x: 214, y: height - 404.5, maxWidth: 370, fontName: "Times-Roman" },
      body5: { x: 204, y: height - 491.5, maxWidth: 370, fontName: "Times-Roman" },
    },
  };

  const layout = layoutByTemplate[templateName] || layoutByTemplate.template1;
    
    switch (task.jenis) {
    case "Veteran":
      if (task.statusVeteran === "janda") {
        return [
        {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213,
          maxWidth: 350,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 pada 30 Juli 2025 dengan No. Pelayanan 2025.0022.121.`,
          x: 204,
          y: height - 245,
          maxWidth: 330,
          fontName: "Times-Roman",
        },        
        {
          text: `Objek pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 215,
          y: height - 304,
          maxWidth: 350,
          fontName: "Times-Roman",
        },        
        {
          text: `Pemohon ${task.namaPemohon} adalah ${task.statusVeteran} dari ${task.namaVeteran} yang diakui sebagai Veteran Pembela Kemerdekaan RI berdasarkan ${task.skVeteran}.`,
          x: 215,
          y: height - 377,
          maxWidth: 350,
          fontName: "Times-Roman",
        },
      ]
      } else {
      return [
        {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213,
          maxWidth: 350,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 pada 30 Juli 2025 dengan No. Pelayanan 2025.0022.121.`,
          x: 204,
          y: height - 245,
          maxWidth: 330,
          fontName: "Times-Roman",
        },        
        {
          text: `Objek pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 215,
          y: height - 304,
          maxWidth: 350,
          fontName: "Times-Roman",
        },        
        {
          text: `Pemohon ${task.namaPemohon} adalah ${task.statusVeteran} dari ${task.namaVeteran} yang diakui sebagai Veteran Pembela Kemerdekaan RI berdasarkan ${task.skVeteran}.`,
          x: 215,
          y: height - 377,
          maxWidth: 350,
          fontName: "Times-Roman",
        },
      ]
      }

    case "Pensiunan":
      if (task.golongan === "I") {
        return [
        {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213.5,
          maxWidth: 370,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Pensiunan ${task.jenisPensiunan.toUpperCase()}`,
          x: 204,
          y: height - 274,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          x: 204,
          y: height - 244.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 214,
          y: height - 301.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan ${task.skPensiun}, pemohon merupakan pensiunan ${task.jenisPensiunan} ${task.golongan}, pendapatan pensiun perbulan sejumlah ${formattedPenghasilan},-`,
          x: 214,
          y: height - 374.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan data, fakta, dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a 1. c) 4) Objek Pajak yang Wajib Pajaknya orang pribadi yang penghasilan semata-mata berasal dari pensiunan badan usaha milik negara/pensiunan BUMD Golongan ${task.golongan} atau setara, sehingga kewajiban membayar PBB-P2 sulit dipenuhi diberikan pengurangan sebesar-besarnya 75% dari PBB-P2 terutang, sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pengurangan sebesar:`,
          x: 204,
          y: height - 490.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
      ];
      } else if (task.golongan === "II") {
        return [
        {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213.5,
          maxWidth: 370,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Pensiunan ${task.jenisPensiunan.toUpperCase()}`,
          x: 204,
          y: height - 274,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          x: 204,
          y: height - 244.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 214,
          y: height - 301.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan ${task.skPensiun}, pemohon merupakan pensiunan ${task.jenisPensiunan} ${task.golongan}, pendapatan pensiun perbulan sejumlah ${formattedPenghasilan},-`,
          x: 214,
          y: height - 374.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan data, fakta, dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a 1. c) 4) Objek Pajak yang Wajib Pajaknya orang pribadi yang penghasilan semata-mata berasal dari pensiunan badan usaha milik negara/pensiunan BUMD Golongan ${task.golongan} atau setara, sehingga kewajiban membayar PBB-P2 sulit dipenuhi diberikan pengurangan sebesar-besarnya 55% dari PBB-P2 terutang, sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pengurangan sebesar:`,
          x: 204,
          y: height - 490.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
      ];
      } else if (task.golongan === "III") {
        return [
        {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213.5,
          maxWidth: 370,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Pensiunan ${task.jenisPensiunan.toUpperCase()}`,
          x: 204,
          y: height - 274,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          x: 204,
          y: height - 244.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 214,
          y: height - 301.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan ${task.skPensiun}, pemohon merupakan pensiunan ${task.jenisPensiunan} ${task.golongan}, pendapatan pensiun perbulan sejumlah ${formattedPenghasilan},-`,
          x: 214,
          y: height - 374.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan data, fakta, dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a 1. c) 4) Objek Pajak yang Wajib Pajaknya orang pribadi yang penghasilan semata-mata berasal dari pensiunan badan usaha milik negara/pensiunan BUMD Golongan ${task.golongan} atau setara, sehingga kewajiban membayar PBB-P2 sulit dipenuhi diberikan pengurangan sebesar-besarnya 40% dari PBB-P2 terutang, sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pengurangan sebesar:`,
          x: 204,
          y: height - 490.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
      ];
      } else {
        return [
        {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213.5,
          maxWidth: 370,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Pensiunan ${task.jenisPensiunan.toUpperCase()}`,
          x: 204,
          y: height - 274,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          x: 204,
          y: height - 244.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 214,
          y: height - 301.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan ${task.skPensiun}, pemohon merupakan pensiunan ${task.jenisPensiunan.toUpperCase()} Golongan ${task.golongan}, pendapatan pensiun perbulan sejumlah ${formattedPenghasilan},-`,
          x: 214,
          y: height - 374.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan data, fakta, dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a 1. c) 4) Objek Pajak yang Wajib Pajaknya orang pribadi yang penghasilan semata-mata berasal dari pensiunan badan usaha milik negara/pensiunan BUMD Golongan ${task.golongan} atau setara, sehingga kewajiban membayar PBB-P2 sulit dipenuhi diberikan pengurangan sebesar-besarnya 25% dari PBB-P2 terutang, sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pengurangan sebesar:`,
          x: 204,
          y: height - 490.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
      ];
      }

    case "Lahan Pertanian":
      if (task.Tanah < 10000) {
        return [
       {
          text: `${task.namaWp}`, 
          ...layout.namaWp,
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Lahan Pertanian`, 
          ...layout.body1,
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          ...layout.body2,
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          ...layout.body3,
        },
        {
          text: `Penghasilan semata-mata dari Lahan Pertanian dengan hasil terbatas dengan luas lahan ${task.Tanah} m².`,
          ...layout.body4,
        },
        {
          text: `Berdasarkan data, fakta dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang No. 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a. 1 b) 1) Wajib Pajak yang penghasilannya semata-mata berasal dari objek pajak berupa lahan pertanian/perkebunan/perikanan/peternakan yang hasilnya sangat terbatas dengan luasan sampai dengan 1 ha diberikan pengurangan sebesar-besarnya 50% dari PBB-P2 yang terutang, sehingga disampaikan saran tindak atas permohonana tersebut dapat dipertimbangkan dengan alternatif pilihan pengurangan sebesar:`,
          ...layout.body5,
        },
      ];
      } else {
        return [
       {
          text: `${task.namaWp}`,
          x: 137,
          y: height - 213.5,
          maxWidth: 370,
          fontName: "Times-Bold",
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Lahan Pertanian`,
          x: 204,
          y: height - 274,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          x: 204,
          y: height - 244.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          x: 214,
          y: height - 301.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Penghasilan semata-mata dari Lahan Pertanian dengan hasil terbatas dengan luas lahan ${task.Tanah} m²`,
          x: 214,
          y: height - 374.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
        {
          text: `Berdasarkan data, fakta dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang No. 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a. 1 b) 1) Wajib Pajak yang penghasilannya semata-mata berasal dari objek pajak berupa lahan pertanian/perkebunan/perikanan/peternakan yang hasilnya sangat terbatas dengan luasan lebih dari 1 ha diberikan pengurangan sebesar-besarnya 25% dari PBB-P2 yang terutang, sehingga disampaikan saran tindak atas permohonana tersebut dapat dipertimbangkan dengan alternatif pilihan pengurangan sebesar:`,
          x: 204,
          y: height - 490.5,
          maxWidth: 370,
          fontName: "Times-Roman",
        },
      ];
      }
      

    case "MBR":
        return [
        {
          text: `${task.namaWp}`,
          ...layout.namaWp,
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Masyarakat Berpenghasilan Rendah (MBR)`,
          ...layout.body1,
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          ...layout.body2,
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          ...layout.body3,
        },
        {
          text: `Berdasarkan Surat Pernyataan pemohon yang diketahui RT, RW, dan Kelurahan setempat, penghasilan pemohon sejumlah ${formattedPenghasilan}`,
          ...layout.body4,
        },
        {
          text: `Berdasarkan data, fakta, dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang No. 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a. 1 d) 3) 1. d) 3) Objek Pajak yang Wajib Pajaknya orang pribadi yang berpenghasilan rendah dengan penghasilan lebih dari Rp. 800.000, sehingga kewajiban membayar PBB sulit dipenuhi diberikan pengurangan sebesar-besarnya 10% dari PBB-P2 terutang, sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pilihan pengurangan sebesar:`,
          ...layout.body5,
        },
        ];

    case "Badan":
        return [
        {
          text: `${task.namaWp}`,
          ...layout.namaWp,
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Badan`,
          ...layout.body1,
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          ...layout.body2,
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          ...layout.body3,
        },
        {
          text: `Laba/Rugi Badan pada tahun 2025 sebesar ${task.labaRugi}`,
          ...layout.body4,
        },
        {
          text: `Berdasarkan data, fakta dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a 2. b) Wajib Pajak Badan yang mengalami kerugian pada tahun Pajak sebelumnya dan mengalami kesulitan likuiditas, dapat diberikan pengurangan sebesar-besarnya 50% (lima puluh persen), sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pilihan pengurangan sebesar:`,
          ...layout.body5,
        },
        ];

        case "Cagar Budaya":
        return [
        {
          text: `${task.namaWp}`,
          ...layout.namaWp,
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Cagar Budaya`,
          ...layout.body1,
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          ...layout.body2,
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          ...layout.body3,
        },
        {
          text: `Diakui sebagai Cagar Budaya dengan ${task.skCagarBudaya}`,
          ...layout.body4,
        },
        {
          text: `Berdasarkan data, fakta dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a. 1. f) Objek Pajak yang berupa cagar budaya diberikan pengurangan sebesar 50%(lima puluh persen), sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan jumlah pengurangan sebesar 50%.`,
        ...layout.body5,
        },
        ];

        case "Perguruan Tinggi Swasta":
        return [
        {
          text: `${task.namaWp}`,
          ...layout.namaWp,
        },
        {
          text: `Pemohon mengajukan permohonan Pengurangan PBB-P2 Tahun 2026 atas dasar Perguruan Tinggi Swasta`,
          ...layout.body1,
        },
        {
          text: `Pemohon ${task.namaPemohon} mengajukan permohonan Pengurangan PBB-P2 Tahun 2025 pada ${task.tanggalPengajuan} dengan No. Pelayanan ${task.noPelayanan}`,
          ...layout.body2,
        },
        {
          text: `Objek Pajak dengan Nama Wajib Pajak ${task.namaWp} dan Nomor Objek Pajak (NOP) ${task.nop} berupa tanah dan bangunan yang beralamat di ${task.alamatOp} dengan jumlah ketetapan PBB-P2 Tahun 2025 sebesar ${formattedKetetapanBerjalan}`,
          ...layout.body3,
        },
        {
          text: `Laba/Rugi Badan pada tahun 2025 sebesar ${task.labaRugi}`,
          ...layout.body4,
        },
        {
          text: `Berdasarkan data, fakta, dan kesimpulan di atas, serta berdasarkan Peraturan Walikota Malang Nomor 8 Tahun 2024 tentang Tata Cara Pemungutan Pajak Daerah Pasal 77 ayat (3) huruf a 2. a) Perguruan tinggi swasta, diberikan pengurangan sebesar-besarnya 50% (lima puluh persen), sehingga disampaikan saran tindak atas permohonan tersebut dapat dipertimbangkan dengan alternatif pilihan pengurangan sebesar:`,
          ...layout.body5,
        },
        ];
  }
};