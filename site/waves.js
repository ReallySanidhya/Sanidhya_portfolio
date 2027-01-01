// Build the curves in normalized screen coordinates so they scale with the viewport.
function createBackdrop(surface) {
  const pen = surface.getContext('2d');
  let width, height, stroke, elapsed = 0, lastFrame = 0;
  function resize() {
    width = surface.clientWidth;
    height = surface.clientHeight;
    const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(2600000 / (width * height)));
    surface.width = Math.round(width * ratio);
    surface.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    stroke = pen.createLinearGradient(0, 0, width, 0);
    for (const [stop, color] of [
      [0, '#66ecd8'], [.18, '#498fc7'], [.5, '#687bea'],
      [.78, '#3eabdb'], [1, '#68f9cc']
    ]) stroke.addColorStop(stop, color);
    draw();
  }
  function draw() {
    const t = elapsed;
    pen.clearRect(0, 0, width, height);
    pen.strokeStyle = stroke;
    const count = width < 700 ? 22 : 36;
    // Two interleaved fans of fine lines, with moving highlights along each crest.
    for (let i = 0; i < count; i++) {
      const s = i / (count - 1);
      const a = Math.sin(t + 2.2 * s);
      const b = Math.cos(t * .7 - 2 * s);
      const y = .69 + .32 * s + .10 * a;
      const mid = .73 + .08 * b;
      const right = .16 + .49 * s + .13 * b;
      pen.beginPath();
      pen.moveTo(-8, height * y);
      pen.bezierCurveTo(width * .24, height * (.48 + .47 * s + .23 * b),
        width * .23, height * (1.23 - .44 * s + .13 * a),
        width * .52, height * mid);
      pen.bezierCurveTo(width * .76, height * (.45 + .48 * s + .14 * a),
        width * .86, height * (.15 + .76 * s + .16 * b),
        width + 8, height * right);
      const shimmer = Math.pow(.5 + .5 * Math.cos(12 * s - 2 * t), 5);
      pen.globalAlpha = .26 + .35 * shimmer;
      pen.lineWidth = .68 + shimmer * .44;
      pen.stroke();
    }
    pen.globalAlpha = 1;
  }
  new ResizeObserver(resize).observe(surface);
  return now => {
    if (now - lastFrame < 48) return;
    elapsed += Math.min(80, now - lastFrame) * .00042;
    lastFrame = now;
    draw();
  };
}
