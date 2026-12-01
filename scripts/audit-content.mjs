/**
 * Audita el contenido del sitio contra la política de publicación en Workana:
 * sin teléfonos, correos, WhatsApp, formularios de contacto ni redes sociales.
 *
 * Uso: npm run audit:content
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const targets = ["app", "components", "lib", "public", "README.md"];
const extensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".md", ".json", ".svg", ".html"]);
const skipped = new Set(["node_modules", ".next", ".git", ".design", "portfolio-runs"]);

const checks = [
  { name: "Correo electrónico", pattern: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi },
  { name: "Enlace mailto o tel", pattern: /\b(?:mailto|tel):/gi },
  { name: "Formulario de contacto", pattern: /<form\b|type=["']email["']|type=["']tel["']/gi },
  { name: "Teléfono internacional", pattern: /\+\d[\d\s().-]{7,}\d/g },
  { name: "Teléfono local", pattern: /(?:\b0?11\b|\b15\b)[\s.-]?\d{4}[\s.-]?\d{4}/g },
  { name: "Enlace de WhatsApp", pattern: /wa\.me|whatsapp|api\.whatsapp\.com/gi },
  {
    name: "Red social",
    pattern: /instagram\.com|facebook\.com|linkedin\.com|tiktok\.com|twitter\.com|x\.com\/|t\.me\//gi,
  },
  { name: "Handle social", pattern: /(?<![\w.])@[a-z0-9._]{3,}(?![\w/])/gi, onlyExtensions: new Set([".ts", ".tsx", ".js", ".jsx", ".md", ".json"]) },
];

const files = [];

function collect(entry) {
  const absolute = path.join(root, entry);
  if (!fs.existsSync(absolute)) return;
  const stats = fs.statSync(absolute);

  if (stats.isDirectory()) {
    for (const child of fs.readdirSync(absolute)) {
      if (skipped.has(child)) continue;
      collect(path.join(entry, child));
    }
    return;
  }

  if (extensions.has(path.extname(absolute))) {
    files.push(absolute);
  }
}

for (const target of targets) collect(target);

const findings = [];

for (const file of files) {
  const relative = path.relative(root, file);
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);
  const extension = path.extname(file);

  for (const check of checks) {
    if (check.onlyExtensions && !check.onlyExtensions.has(extension)) continue;

    lines.forEach((line, index) => {
      const matches = line.match(check.pattern);
      if (!matches) return;

      for (const match of matches) {
        findings.push({
          check: check.name,
          file: relative,
          line: index + 1,
          match: match.trim(),
        });
      }
    });
  }
}

console.log("");
console.log("Auditoría de contenido · Protocolo anti-evasión");
console.log(`Archivos revisados: ${files.length}`);
console.log("");

if (findings.length === 0) {
  console.log("Sin hallazgos: no se detectaron teléfonos, correos, WhatsApp, formularios ni redes.");
  console.log("");
  process.exit(0);
}

for (const finding of findings) {
  console.log(`[${finding.check}] ${finding.file}:${finding.line} → ${finding.match}`);
}

console.log("");
console.log(`Total de hallazgos: ${findings.length}`);
process.exit(1);
