import { readFileSync } from "node:fs";
import { site } from "../src/config/site.ts";

type ThemeName = "light" | "dark";
type Variables = Record<string, string>;

interface ContrastRule {
  foreground: string[];
  background: string[];
  minimum: number;
  theme?: ThemeName;
}

const THEME_FILES: Record<ThemeName, string> = {
  light: "src/styles/themes/light.css",
  dark: "src/styles/themes/dark.css",
};

const TOKEN_FILES = [
  "src/styles/tokens/colors.css",
  "src/styles/tokens/finish.css",
];

const BACKGROUNDS = [
  "background",
  "background-alt",
  "surface",
  "surface-raised",
  "surface-sunken",
];

const STATUSES = ["success", "warning", "danger", "info"];

const TEXT = 4.5;
const NON_TEXT = 3;

const HERO_BACKGROUNDS = ["gallery-0", "gallery-100"];

const RULES: ContrastRule[] = [
  {
    foreground: [
      "text-primary",
      "text-secondary",
      "text-muted",
      "link",
      "link-hover",
      "accent-text",
    ],
    background: BACKGROUNDS,
    minimum: TEXT,
  },
  {
    foreground: STATUSES.map((status) => `status-${status}`),
    background: BACKGROUNDS,
    minimum: TEXT,
  },
  ...STATUSES.map((status) => ({
    foreground: [`status-${status}`, "text-primary"],
    background: [`status-${status}-bg`],
    minimum: TEXT,
  })),
  {
    foreground: ["text-on-primary"],
    background: [
      "action-primary",
      "action-primary-hover",
      "action-primary-active",
    ],
    minimum: TEXT,
  },
  {
    foreground: ["text-on-secondary"],
    background: [
      "action-secondary",
      "action-secondary-hover",
      "action-secondary-active",
    ],
    minimum: TEXT,
  },
  {
    foreground: ["selection-text"],
    background: ["selection-background"],
    minimum: TEXT,
  },
  {
    foreground: [
      "border-strong",
      "focus",
      "action-primary",
      "action-secondary",
    ],
    background: BACKGROUNDS,
    minimum: NON_TEXT,
  },
  {
    foreground: ["focus-on-primary"],
    background: ["action-primary"],
    minimum: NON_TEXT,
  },
  {
    foreground: ["on-accent"],
    background: ["accent-text"],
    minimum: TEXT,
  },
  {
    foreground: ["finish-primary-fg"],
    background: ["finish-primary-from", "finish-primary-to"],
    minimum: TEXT,
  },
  {
    foreground: ["gallery-900", "gallery-600"],
    background: HERO_BACKGROUNDS,
    minimum: TEXT,
    theme: "light",
  },
  {
    foreground: ["brand-700"],
    background: [...HERO_BACKGROUNDS, "ivory-50", "ivory-100", "ivory-0"],
    minimum: TEXT,
    theme: "light",
  },
];

function readDeclarations(path: string): Variables {
  const css = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const variables: Variables = {};

  for (const [, name, value] of css.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    if (name && value) {
      variables[name] = value.trim();
    }
  }

  return variables;
}

function readPalette(): Variables {
  const { primary, secondary, neutral, ivory, gallery } =
    site.appearance.colors;
  const variables: Variables = {};

  const scales: [string, Record<string, string>][] = [
    ["brand", { ...primary }],
    ["secondary", { ...secondary }],
    ["neutral", { ...neutral }],
    ["ivory", { ...ivory }],
    ["gallery", { ...gallery }],
  ];

  for (const [prefix, scale] of scales) {
    for (const [step, value] of Object.entries(scale)) {
      variables[`color-${prefix}-${step}`] = value;
    }
  }

  return variables;
}

function resolve(name: string, variables: Variables, depth = 0): string {
  const value = variables[name];

  if (value === undefined) {
    throw new Error(`--${name} is not defined`);
  }

  const reference = value.match(/^var\(--([\w-]+)\)$/);

  if (reference?.[1] && depth < 10) {
    return resolve(reference[1], variables, depth + 1);
  }

  const mix = value.match(/^color-mix\(in srgb,\s*(.+)\)$/);

  if (mix?.[1]) {
    return resolveMix(mix[1], variables, depth);
  }

  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    throw new Error(`--${name} resolves to an unsupported value: ${value}`);
  }

  return value;
}

function splitArguments(text: string): string[] {
  const parts: string[] = [];
  let level = 0;
  let current = "";

  for (const character of text) {
    if (character === "(") level++;
    if (character === ")") level--;

    if (character === "," && level === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += character;
    }
  }

  parts.push(current.trim());

  return parts;
}

function toChannels(hex: string): number[] {
  const digits =
    hex.length === 4
      ? [...hex.slice(1)].map((digit) => digit + digit).join("")
      : hex.slice(1);

  return [0, 2, 4].map((index) => parseInt(digits.slice(index, index + 2), 16));
}

function resolveMix(text: string, variables: Variables, depth: number): string {
  const operands = splitArguments(text).map((operand) => {
    const match = operand.match(/^(.*?)(?:\s+(\d+(?:\.\d+)?)%)?$/);
    const color = match?.[1]?.trim() ?? operand;
    const percent = match?.[2] === undefined ? undefined : Number(match[2]);
    const reference = color.match(/^var\(--([\w-]+)\)$/);

    if (color === "transparent") {
      throw new Error("color-mix with transparent is not a solid color");
    }

    return {
      hex: reference?.[1] ? resolve(reference[1], variables, depth + 1) : color,
      percent,
    };
  });

  const [first, second] = operands;

  if (!first || !second) {
    throw new Error(`Unsupported color-mix: ${text}`);
  }

  const secondShare =
    second.percent ?? (first.percent === undefined ? 50 : 100 - first.percent);
  const weight = secondShare / 100;
  const a = toChannels(first.hex);
  const b = toChannels(second.hex);

  return (
    "#" +
    a
      .map((channel, index) =>
        Math.round(channel * (1 - weight) + (b[index] ?? 0) * weight)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function luminance(hex: string): number {
  const digits =
    hex.length === 4
      ? [...hex.slice(1)].map((digit) => digit + digit).join("")
      : hex.slice(1);

  const [red = 0, green = 0, blue = 0] = [0, 2, 4]
    .map((index) => parseInt(digits.slice(index, index + 2), 16) / 255)
    .map((channel) =>
      channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string): number {
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a,
  );

  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
}

const palette = readPalette();
const tokens = TOKEN_FILES.reduce<Variables>(
  (all, file) => ({ ...all, ...readDeclarations(file) }),
  {},
);
let checks = 0;
const failures: string[] = [];

for (const [theme, file] of Object.entries(THEME_FILES)) {
  const variables = { ...palette, ...tokens, ...readDeclarations(file) };

  for (const rule of RULES) {
    if (rule.theme && rule.theme !== theme) {
      continue;
    }

    for (const foreground of rule.foreground) {
      for (const background of rule.background) {
        checks++;

        try {
          const fg = resolve(`color-${foreground}`, variables);
          const bg = resolve(`color-${background}`, variables);
          const ratio = contrast(fg, bg);

          if (ratio < rule.minimum) {
            failures.push(
              `${theme.padEnd(5)}  ${foreground} (${fg}) on ${background} (${bg}): ` +
                `${ratio.toFixed(2)} < ${rule.minimum}`,
            );
          }
        } catch (error) {
          failures.push(`${theme.padEnd(5)}  ${(error as Error).message}`);
        }
      }
    }
  }
}

if (failures.length > 0) {
  console.error(
    `Contrast check failed: ${failures.length} of ${checks} combinations.\n`,
  );
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Contrast check passed: ${checks} combinations meet WCAG 2.2 AA.`);
