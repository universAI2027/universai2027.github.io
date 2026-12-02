const WIDTH = 620;
const HEIGHT = 590;

function hash(x, y) {
  let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function noise(x, y) {
  const ix = Math.floor(x); const iy = Math.floor(y);
  const fx = x - ix; const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx); const sy = fy * fy * (3 - 2 * fy);
  const top = hash(ix, iy) * (1 - sx) + hash(ix + 1, iy) * sx;
  const bottom = hash(ix, iy + 1) * (1 - sx) + hash(ix + 1, iy + 1) * sx;
  return top * (1 - sy) + bottom * sy;
}

function cloudNoise(x, y) {
  let value = 0; let weight = .5;
  for (let octave = 0; octave < 6; octave++) {
    value += noise(x, y) * weight;
    x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; weight *= .5;
  }
  return value;
}

// Render the detailed gas and dust once, then reuse the texture during hover.
// This is an artistic sky, not a photograph of a particular astronomical object.
export function createNebula() {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH; canvas.height = HEIGHT;
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const image = context.createImageData(WIDTH, HEIGHT);
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const u = x / WIDTH; const v = y / HEIGHT;
      const warpX = noise(u * 4 + 12, v * 4 + 8) * 2.4;
      const warpY = noise(u * 4 + 42, v * 4 + 31) * 2.4;
      const gas = cloudNoise(u * 6 + warpX, v * 6 + warpY);
      const dust = cloudNoise(u * 12 + warpY + 27, v * 12 + warpX + 63);
      const lane = v - (.72 - .42 * u + .085 * Math.sin(u * 8 + warpY));
      const envelope = Math.exp(-lane * lane / .035) * Math.exp(-Math.pow((u - .52) / .57, 4));
      const density = Math.pow(Math.max(0, (gas - .23) * 2), 1.6) * envelope;
      const dustShadow = Math.min(.85, Math.max(0, dust - .43) * 3.5);
      const violet = noise(u * 3 + 61, v * 3 + 24);
      const grain = (hash(x + 33, y + 47) - .5) * 7;
      const offset = (y * WIDTH + x) * 4;
      image.data[offset] = 78 + density * 105 + violet * 38 + grain;
      image.data[offset + 1] = 116 + density * 110 - violet * 39 + grain;
      image.data[offset + 2] = 157 + density * 98 + grain;
      image.data[offset + 3] = Math.min(205, density * (1 - dustShadow) * 260);
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

export function createStars() {
  let seed = 2027;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 480 }, (_, index) => {
    const bright = index % 27 === 0;
    const tint = random();
    return {
      x: random() * WIDTH,
      y: random() * HEIGHT,
      radius: bright ? .95 + random() * .5 : .25 + random() * .55,
      phase: random() * Math.PI * 2,
      brightness: bright ? .7 + random() * .25 : .15 + random() * .45,
      depth: .3 + random() * .7,
      color: tint < .18 ? '255,226,201' : tint < .5 ? '193,219,255' : '233,242,250',
      bright,
    };
  });
}
