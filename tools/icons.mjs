// Architectural house & percentage emblem for PT Property Mais-Valias (no external assets).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function drawDistSeg(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay;
  const wx = px - ax, wy = py - ay;
  const c1 = wx * vx + wy * vy;
  if (c1 <= 0) return Math.hypot(px - ax, py - ay);
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(px - bx, py - by);
  const t = c1 / c2;
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.042;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;

      // Clean pitched roof + house walls + gold accent bar
      const dRoofL = drawDistSeg(nx, ny, 0.22, 0.48, 0.50, 0.23);
      const dRoofR = drawDistSeg(nx, ny, 0.50, 0.23, 0.78, 0.48);
      const dWallL = drawDistSeg(nx, ny, 0.28, 0.44, 0.28, 0.77);
      const dWallR = drawDistSeg(nx, ny, 0.72, 0.44, 0.72, 0.77);
      const dBase = drawDistSeg(nx, ny, 0.28, 0.77, 0.72, 0.77);

      const dBar1 = drawDistSeg(nx, ny, 0.41, 0.65, 0.59, 0.47);
      const dDot1 = Math.hypot(nx - 0.42, ny - 0.49);
      const dDot2 = Math.hypot(nx - 0.58, ny - 0.63);

      const onHouse = Math.min(dRoofL, dRoofR, dWallL, dWallR, dBase) <= stroke / n;
      const onPercent = dBar1 <= (stroke * 0.78) / n || dDot1 <= 0.036 || dDot2 <= 0.036;

      const color = onPercent ? 0xd8b473 : onHouse ? 0xf5f3ec : 0x274c5e;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
