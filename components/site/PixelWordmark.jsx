const glyphs = {
  T: [
    "1111111",
    "1111111",
    "0011100",
    "0011100",
    "0011100",
    "0011100",
    "0011100",
    "0011100",
    "0011100",
  ],
  E: [
    "1111111",
    "1111111",
    "1100000",
    "1100000",
    "1111110",
    "1111110",
    "1100000",
    "1100000",
    "1111111",
  ],
  C: [
    "0111110",
    "1111111",
    "1100000",
    "1100000",
    "1100000",
    "1100000",
    "1100000",
    "1111111",
    "0111110",
  ],
  H: [
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1111111",
    "1111111",
    "1100011",
    "1100011",
    "1100011",
  ],
  R: [
    "1111110",
    "1111111",
    "1100011",
    "1100011",
    "1111111",
    "1111111",
    "1101100",
    "1100110",
    "1100011",
  ],
  S: [
    "0111110",
    "1111111",
    "1100000",
    "1100000",
    "0111110",
    "0111111",
    "0000011",
    "1111111",
    "0111110",
  ],
  O: [
    "0111110",
    "1111111",
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1111111",
    "0111110",
  ],
  L: [
    "1100000",
    "1100000",
    "1100000",
    "1100000",
    "1100000",
    "1100000",
    "1100000",
    "1111111",
    "1111111",
  ],
  V: [
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "0110110",
    "0110110",
    "0011100",
    "0011100",
  ],
};

const bands = [
  "var(--field-crest)",
  "var(--field-hover)",
  "var(--field-lit)",
  "var(--field-mid)",
  "var(--field-dim)",
];

const GLYPH_WIDTH = 7;
const GLYPH_HEIGHT = 9;
const LETTER_PITCH = 9;
const LINE_GAP = 3;
const LINE_ONE = "TECH";
const LINE_TWO = "RESOLVER";
const LINE_ONE_WIDTH = LINE_ONE.length * LETTER_PITCH - (LETTER_PITCH - GLYPH_WIDTH);
const LINE_TWO_WIDTH = LINE_TWO.length * LETTER_PITCH - (LETTER_PITCH - GLYPH_WIDTH);
const WORDMARK_HEIGHT = GLYPH_HEIGHT * 2 + LINE_GAP;

function cellsFor(text, offsetX, offsetY) {
  const cells = [];
  let cursor = offsetX;

  for (const character of text) {
    const glyph = glyphs[character];
    if (!glyph) {
      cursor += LETTER_PITCH;
      continue;
    }

    glyph.forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell === "1") {
          cells.push({
            key: `${cursor + x}-${offsetY + y}`,
            x: cursor + x,
            y: offsetY + y,
          });
        }
      });
    });

    cursor += LETTER_PITCH;
  }

  return cells;
}

const cells = [
  ...cellsFor(
    LINE_ONE,
    Math.floor((LINE_TWO_WIDTH - LINE_ONE_WIDTH) / 2),
    0
  ),
  ...cellsFor(LINE_TWO, 0, GLYPH_HEIGHT + LINE_GAP),
];

export default function PixelWordmark({ className }) {
  return (
    <svg
      viewBox={`-1 -1 ${LINE_TWO_WIDTH + 2} ${WORDMARK_HEIGHT + 2}`}
      role="img"
      aria-label="Tech Resolver"
      className={`pixel-wordmark ${className || ""}`}
    >
      <title>Tech Resolver</title>
      {cells.map((cell) => {
        const band = Math.min(
          bands.length - 1,
          Math.floor((cell.y / WORDMARK_HEIGHT) * bands.length)
        );

        return (
          <rect
            key={cell.key}
            x={cell.x}
            y={cell.y}
            width="0.96"
            height="0.96"
            className="pixel-wordmark-cell"
            style={{
              fill: bands[band],
              animationDelay: `${((cell.x + cell.y) * 10) % 500}ms`,
            }}
          />
        );
      })}
    </svg>
  );
}
