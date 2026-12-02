// An original square labyrinth motif inspired by Knossian coin designs.
// Alternating gates let a continuous path wind inward without intersections.
export function createKnossosMaze() {
  const path = new Path2D();
  const step = 26;
  const center = { x: 310, y: 295 };
  const move = (x, y) => path.moveTo(center.x + x * step, center.y + y * step);
  const line = (x, y) => path.lineTo(center.x + x * step, center.y + y * step);
  move(-.25, 8);
  const circuits = [
    { radius: 5, from: -.25, to: 1.25 },
    { radius: 6, from: 1.25, to: -.75 },
    { radius: 7, from: -.75, to: .75 },
    { radius: 4, from: .75, to: -.25 },
    { radius: 1, from: -.25, to: .75 },
    { radius: 2, from: .75, to: -.75 },
    { radius: 3, from: -.75, to: .25 },
  ];
  for (const { radius, from, to } of circuits) {
    const side = from < 0 ? -1 : 1;
    line(from, radius);
    line(side * radius, radius);
    line(side * radius, -radius);
    line(-side * radius, -radius);
    line(-side * radius, radius);
    line(to, radius);
  }
  line(.25, 0);
  line(0, 0);

  return (context, pointer, strength, time, reducedMotion, stars) => {
    if (strength <= 0) return;
    const nearest = Math.min(...stars.map(star => Math.hypot(pointer.x - star.x, pointer.y - star.y)));
    const light = strength * (.2 + .8 * Math.max(0, 1 - nearest / 55));
    const reveal = context.createRadialGradient(pointer.x, pointer.y, 5, pointer.x, pointer.y, 150);
    reveal.addColorStop(0, 'rgba(183,246,234,.8)');
    reveal.addColorStop(.38, 'rgba(114,217,212,.48)');
    reveal.addColorStop(.75, 'rgba(84,174,187,.16)');
    reveal.addColorStop(1, 'rgba(84,174,187,0)');

    context.save();
    context.lineJoin = 'round';
    context.lineCap = 'round';
    // A barely visible outline helps the locally revealed corners read as a maze.
    context.strokeStyle = `rgba(137,213,216,${light * .045})`;
    context.lineWidth = .65;
    context.stroke(path);
    context.strokeStyle = reveal;
    context.globalAlpha = light * .13;
    context.lineWidth = 6;
    context.stroke(path);
    context.globalAlpha = light * .74;
    context.lineWidth = .85;
    context.stroke(path);
    if (!reducedMotion) {
      context.globalAlpha = light;
      context.lineWidth = 1.4;
      context.setLineDash([15, 235]);
      context.lineDashOffset = -time * 32;
      context.stroke(path);
    }
    context.restore();
  };
}
