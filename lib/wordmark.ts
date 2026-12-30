import { contributionCell } from "./contribution-cell";

const wide: Record<string, string[]> = {
  G: ["01111", "10000", "10000", "10111", "10001", "10001", "01111"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"]
};
const medium: Record<string, string[]> = {
  G: ["0111", "1000", "1000", "1011", "1001", "1001", "0111"],
  I: ["1111", "0010", "0010", "0010", "0010", "0010", "1111"],
  T: ["1111", "0010", "0010", "0010", "0010", "0010", "0010"],
  P: ["1110", "1001", "1001", "1110", "1000", "1000", "1000"],
  L: ["1000", "1000", "1000", "1000", "1000", "1000", "1111"],
  U: ["1001", "1001", "1001", "1001", "1001", "1001", "0110"],
  S: ["0111", "1000", "1000", "0110", "0001", "0001", "1110"],
  E: ["1111", "1000", "1000", "1110", "1000", "1000", "1111"]
};
const compact: Record<string, string[]> = {
  G: ["111", "100", "101", "101", "111"], I: ["111", "010", "010", "010", "111"],
  T: ["111", "010", "010", "010", "010"], P: ["111", "101", "111", "100", "100"],
  L: ["100", "100", "100", "100", "111"], U: ["101", "101", "101", "101", "111"],
  S: ["111", "100", "111", "001", "111"], E: ["111", "100", "111", "100", "111"]
};

export function wordmarkLayout(width: number, tile: number) {
  const letterWidth = width >= 47.5 * tile ? 5 : width >= 39.5 * tile ? 4 : 3;
  return { letterWidth, columns: letterWidth * 8 + 7, rows: letterWidth === 3 ? 5 : 7,
    font: letterWidth === 5 ? wide : letterWidth === 4 ? medium : compact };
}

export function drawWordmark(ctx: CanvasRenderingContext2D, rect: DOMRect, tile: number, scroll: number, firstRow: number) {
  const { letterWidth, columns, font } = wordmarkLayout(rect.width, tile);
  const firstColumn = Math.round((rect.left + (rect.width - columns * tile) / 2) / tile);
  const topRow = Math.ceil((rect.top + scroll) / tile) - firstRow;
  const { inset, size, radius } = contributionCell(tile);
  const colors = ["#26c54e", "#46e66a", "#2ea843", "#39d353"];
  [..."GITPLUSE"].forEach((letter, index) => font[letter].forEach((row, y) =>
    [...row].forEach((bit, x) => {
      if (bit !== "1") return;
      // Keep the varied green tones stable as the page scrolls.
      const column = firstColumn + index * (letterWidth + 1) + x;
      const shade = Math.abs(Math.imul(column + 11, 73) ^ Math.imul(y + 7, 151));
      ctx.fillStyle = colors[shade % colors.length];
      ctx.beginPath();
      ctx.roundRect(column * tile + inset,
        (topRow + y) * tile + inset, size, size, radius);
      ctx.fill();
    })));
}
