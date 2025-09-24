import { FONTS } from '@/assets/fonts';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { TDocumentDefinitions } from 'pdfmake/interfaces';

pdfMake.vfs = pdfFonts.vfs;

pdfMake.fonts = {
  NotoSansTC: {
    normal: FONTS.YaHei,
    bold: FONTS.YaHei,
    italics: FONTS.YaHei,
    bolditalics: FONTS.YaHei,
  },
};

export function generatePdf(data: TDocumentDefinitions, filename: string) {
  pdfMake.createPdf(data).download(filename);
}
