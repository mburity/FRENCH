// Renders app/icons/logo.svg to PNGs (via headless Edge) and builds a Windows .ico
// Usage: node tools/make-icons.js
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const icons = path.join(root, 'app', 'icons');
const svg = fs.readFileSync(path.join(icons, 'logo.svg'), 'utf8');
const edge = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(fs.existsSync);
if (!edge) throw new Error('Microsoft Edge not found');

const tmpDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'icons-'));
function render(size, out) {
  const html = path.join(tmpDir, `i${size}.html`);
  fs.writeFileSync(html, `<!doctype html><html><head><style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block;width:${size}px;height:${size}px}</style></head><body>${svg}</body></html>`);
  execFileSync(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000', `--window-size=${size},${size}`, `--screenshot=${out}`, 'file:///' + html.replace(/\\/g, '/')], { stdio: 'ignore' });
  if (!fs.existsSync(out)) throw new Error('render failed for ' + size);
}

const sizes = [16, 24, 32, 48, 64, 128, 256];
const pngs = {};
for (const s of [...sizes, 180, 192, 512]) {
  const out = path.join(s === 180 || s === 192 || s === 512 ? icons : tmpDir, s === 180 ? 'apple-touch-icon.png' : `icon-${s}.png`);
  render(s, out);
  pngs[s] = fs.readFileSync(out);
}

// ICO container with PNG-compressed entries
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = [], datas = [];
for (const s of sizes) {
  const e = Buffer.alloc(16), d = pngs[s];
  e.writeUInt8(s >= 256 ? 0 : s, 0); e.writeUInt8(s >= 256 ? 0 : s, 1);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(d.length, 8); e.writeUInt32LE(offset, 12);
  offset += d.length; entries.push(e); datas.push(d);
}
fs.writeFileSync(path.join(icons, 'parcours.ico'), Buffer.concat([header, ...entries, ...datas]));
fs.rmSync(tmpDir, { recursive: true, force: true });
console.log('Icons written to app/icons/');
