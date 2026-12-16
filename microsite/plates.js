// Draw the exhibition preview and print mock-up samples.
(() => {
  const { width, height, makePaper, makeImpressions, shapeForSeed, motionForSeed, fitImprints } = window.afterimageRules;
  const backgrounds = new Map();

  // Silhouettes from the geometric versions in the December 3 project history.
  const earlyStudies = {
    crescent: {
      name: 'Crescent',
      outline: 'M 414 73 C 282 33 144 86 87 210 C 36 345 81 497 190 561 ' +
        'C 291 621 415 587 477 489 C 396 531 303 516 241 453 ' +
        'C 155 366 161 241 226 154 C 276 90 346 63 414 73 Z',
    },
    diamond: {
      name: 'Diamond',
      outline: 'M 258 66 L 487 289 L 306 587 L 67 355 Z ' +
        'M 250 195 L 369 309 L 290 441 L 174 333 Z',
    },
    frame: {
      name: 'Offset rectangular frame',
      outline: 'M 94 63 L 468 63 L 468 584 L 94 584 Z ' +
        'M 152 139 L 383 139 L 383 484 L 152 484 Z',
    },
  };

  function drawPlate(canvas) {
    const seed = Number(canvas.dataset.variation);
    const count = Number(canvas.dataset.overlaps || 20);
    const dark = canvas.hasAttribute('data-dark');
    const ink = dark ? 231 : 0;
    const tone = dark ? 33 : 255;
    if (!backgrounds.has(tone)) backgrounds.set(tone, makePaper(tone, ink));

    const shape = shapeForSeed(seed, earlyStudies[canvas.dataset.study]);
    const layers = makeImpressions(ink, new Path2D(shape.outline));
    const motion = motionForSeed(seed, count);
    const imprints = seed === 0 ? motion : fitImprints(motion, shape.outline);
    const context = canvas.getContext('2d');
    context.scale(canvas.width / width, canvas.height / height);
    context.drawImage(backgrounds.get(tone), 0, 0);
    for (const imprint of imprints) {
      context.save();
      context.translate(imprint.x, imprint.y);
      context.rotate(imprint.angle);
      context.scale(imprint.scale, imprint.scale);
      context.globalAlpha = imprint.opacity;
      context.drawImage(layers[imprint.softness], -275, -325);
      context.restore();
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      drawPlate(entry.target);
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '200px' });

  const [hero, ...previews] = document.querySelectorAll('canvas[data-variation]');
  drawPlate(hero);
  previews.forEach(canvas => observer.observe(canvas));
})();
