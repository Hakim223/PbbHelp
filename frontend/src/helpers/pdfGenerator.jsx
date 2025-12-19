import telaahMax25 from "../scenes/kanban/draftTelaahMax25.pdf";
import telaahMax40 from "../scenes/kanban/draftTelaahMax40.pdf";
import telaahMax50 from "../scenes/kanban/draftTelaahMax50.pdf";
import telaahMax55 from "../scenes/kanban/draftTelaahMax55.pdf";
import telaahMax65 from "../scenes/kanban/draftTelaahMax65.pdf";
import telaah50 from "../scenes/kanban/draftTelaah50.pdf";
import telaah75 from "../scenes/kanban/draftTelaah75.pdf";

import draftTelaahMax10MBR1 from "../scenes/kanban/draftTelaahMax10MBR1.pdf";
import draftTelaahMax10MBR2 from "../scenes/kanban/draftTelaahMax10MBR2.pdf";
import draftTelaahMax25MBR1 from "../scenes/kanban/draftTelaahMax25MBR1.pdf";
import draftTelaahMax25MBR2 from "../scenes/kanban/draftTelaahMax25MBR2.pdf";
import draftTelaahMax50MBR1 from "../scenes/kanban/draftTelaahMax50MBR1.pdf";
import draftTelaahMax50MBR2 from "../scenes/kanban/draftTelaahMax50MBR2.pdf";

import draftTelaahMax50Badan1 from "../scenes/kanban/draftTelaahMax50Badan1.pdf";
import draftTelaahMax50Badan2 from "../scenes/kanban/draftTelaahMax50Badan2.pdf";
import draftTelaahMax50Badan3 from "../scenes/kanban/draftTelaahMax50Badan3.pdf";
import draftTelaahMax50Badan4 from "../scenes/kanban/draftTelaahMax50Badan4.pdf";

import draftTelaahMax50Cagar1 from "../scenes/kanban/draftTelaahMax50Cagar1.pdf";
import draftTelaahMax50Cagar2 from "../scenes/kanban/draftTelaahMax50Cagar2.pdf";
import draftTelaahMax50Cagar3 from "../scenes/kanban/draftTelaahMax50Cagar3.pdf";
import draftTelaahMax50Cagar4 from "../scenes/kanban/draftTelaahMax50Cagar4.pdf";

import draftTelaahMax50Perguruan1 from "../scenes/kanban/draftTelaahMax50Perguruan1.pdf";
import draftTelaahMax50Perguruan2 from "../scenes/kanban/draftTelaahMax50Perguruan2.pdf";
import draftTelaahMax50Perguruan3 from "../scenes/kanban/draftTelaahMax50Perguruan3.pdf";
import draftTelaahMax50Perguruan4 from "../scenes/kanban/draftTelaahMax50Perguruan4.pdf";

import telaahMax25LahanPertanian1 from "../scenes/kanban/draftTelaahMax25LahanPertanian1.pdf";
import telaahMax25LahanPertanian2 from "../scenes/kanban/draftTelaahMax25LahanPertanian2.pdf";
import telaahMax50LahanPertanian1 from "../scenes/kanban/draftTelaahMax50LahanPertanian1.pdf";
import telaahMax50LahanPertanian2 from "../scenes/kanban/draftTelaahMax50LahanPertanian2.pdf";

import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getParagraphsByDasar } from "./paragraphs";
  
  export const generatePDF = async (task) => {
    try {
      const selectedTemplate = task.selectedTemplate;

      if (!selectedTemplate) {
        throw new Error("Template belum dipilih oleh pengguna.");
      }
      const existingPdfBytes = await fetch(selectedTemplate).then((res) =>
        res.arrayBuffer()
      );
      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      const pages = pdfDoc.getPages();
      const page = pages[0];
      const { height } = page.getSize();

      const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
      const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
      const color = rgb(0, 0, 0);
      const fontSize = 11;

      const drawJustifiedText = (
        text,
        x,
        yStart,
        maxWidth,
        fontName = "Times-Roman",
        lineHeight = 15
      ) => {
        const font = fontName === "Times-Bold" ? fontBold : fontRegular;
        const fontSize = 11;

        const paragraphs = text.split("\n");
        let offsetY = 0;

        for (const paragraph of paragraphs) {
          const words = paragraph.split(" ");
          let line = "";
          const lines = [];

          for (const word of words) {
            const width = font.widthOfTextAtSize(line + word + " ", fontSize);
            if (width < maxWidth) line += word + " ";
            else {
              lines.push(line.trim());
              line = word + " ";
            }
          }
          lines.push(line.trim());

          lines.forEach((lineText, i) => {
            const isLastLine = i === lines.length - 1;
            const wordsInLine = lineText.split(" ");
            const lineWidth = font.widthOfTextAtSize(lineText, fontSize);

            if (isLastLine || wordsInLine.length === 1) {
              page.drawText(lineText, {
                x,
                y: yStart - offsetY,
                size: fontSize,
                font,
                color,
              });
            } else {
              const extraSpace = (maxWidth - lineWidth) / (wordsInLine.length - 1);
              let currentX = x;

              wordsInLine.forEach((word) => {
                page.drawText(word, {
                  x: currentX,
                  y: yStart - offsetY,
                  size: fontSize,
                  font,
                  color,
                });
                const wordWidth = font.widthOfTextAtSize(word + " ", fontSize);
                currentX += wordWidth + extraSpace;
              });
            }

            offsetY += lineHeight;
          });

          offsetY += lineHeight * 0.5;
        }

        return yStart - offsetY;
      };

      const paragraphs = getParagraphsByDasar(task, height);
      for (const p of paragraphs) {
        drawJustifiedText(p.text, p.x, p.y, p.maxWidth, p.fontName);
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      window.open(url);
    } catch (error) {
      console.error("Gagal generate PDF:", error);
    }
  };

export const getTemplateOptionsForTask = (task) => {
  const jenis = task.jenis?.trim();
  const golongan = task.golongan?.trim();
  const luasTanah = Number(task.Tanah) || 0;
  const penghasilan = Number(task.penghasilan) || 0;

  if (jenis === "Lahan Pertanian") {
    if (luasTanah < 10000) {
      return [
        { label: "Versi 1 - Lahan < 1 Ha", file: telaahMax50LahanPertanian1 },
        { label: "Versi 2 - Lahan < 1 Ha", file: telaahMax50LahanPertanian2 },
      ];
    } else {
      return [
        { label: "Versi 1 - Lahan < 1 Ha", file: telaahMax25LahanPertanian1 },
        { label: "Versi 2 - Lahan < 1 Ha", file: telaahMax25LahanPertanian2 },
      ];
    }
  }

  if (jenis === "MBR") {
    if (penghasilan <= 300000) 
      return [
        { label: "Versi 1 - MBR ≤ 300 Ribu", file: draftTelaahMax50MBR1 },
        { label: "Versi 2 - MBR ≤ 300 Ribu", file: draftTelaahMax50MBR2 },
      ];
    else if (penghasilan <= 800000) {
      return [
        { label: "Versi 1 - MBR ≤ 800 Ribu", file: draftTelaahMax25MBR1 },
        { label: "Versi 2 - MBR ≤ 800 Ribu", file: draftTelaahMax25MBR2 },
      ];
    } else {
        return [
          { label: "Versi 1 - MBR > 800 Ribu", file: draftTelaahMax10MBR1 },
          { label: "Versi 2 MBR > 800 Ribu", file: draftTelaahMax10MBR2 },
        ]
      }
  }

  if (jenis === "Pensiunan") {
    switch (golongan) {
      case "I":
        return [{ label: "Gol. I", file: telaah75 }];
      case "II":
        return [{ label: "Gol. II", file: telaahMax55 }];
      case "III":
        return [{ label: "Gol. III", file: telaahMax40 }];
      case "IV":
        return [{ label: "Gol. IV", file: telaahMax25 }];
      default:
        return [{ label: "Golongan Tidak Diketahui", file: telaahMax50 }];
    }
  }

  if (jenis === "Veteran") return [{ label: "Veteran", file: telaah75 }];
  if (jenis === "Cagar Budaya") 
    return [
      { label: "Versi 1 - Cagar Budaya", file: draftTelaahMax50Cagar1 },
      { label: "Versi 2 - Cagar Budaya", file: draftTelaahMax50Cagar2 },
      { label: "Versi 3 - Cagar Budaya", file: draftTelaahMax50Cagar3 },
      { label: "Versi 4 - Cagar Budaya", file: draftTelaahMax50Cagar4 },
    ];
  if (jenis === "Badan") 
    return [
      { label: "Versi 1 - Badan", file: draftTelaahMax50Badan1 },
      { label: "Versi 2 - Badan", file: draftTelaahMax50Badan2 },
      { label: "Versi 3 - Badan", file: draftTelaahMax50Badan3 },
      { label: "Versi 4 - Badan", file: draftTelaahMax50Badan4 },
    ];
  if (jenis === "Perguruan Tinggi Swasta") 
    return [
      { label: "Versi 1 - Perguruan Tinggi Swasta", file: draftTelaahMax50Perguruan1 },
      { label: "Versi 2 - Perguruan Tinggi Swasta", file: draftTelaahMax50Perguruan2 },
      { label: "Versi 3 - Perguruan Tinggi Swasta", file: draftTelaahMax50Perguruan3 },
      { label: "Versi 4 - Perguruan Tinggi Swasta", file: draftTelaahMax50Perguruan4 },
    ];

  return [{ label: "Template Umum", file: telaahMax50 }];
};
