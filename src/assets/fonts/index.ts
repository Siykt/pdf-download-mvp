function getFont(font: string) {
  return new URL(font, import.meta.url).href;
}

export const FONTS = {
  YaHei: getFont('YaHei.ttf'),
};
