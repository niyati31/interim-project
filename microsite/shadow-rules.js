// Shared silhouette, texture, and exposure rules for Afterimage.
window.afterimageRules = (() => {
  const width = 1080;
  const height = 1080;
  const originalOutline = (
    'M 65 338 C 29 246 51 136 122 81 ' +
    'C 182 34 288 22 373 57 C 457 92 507 176 493 266 ' +
    'C 482 346 414 409 368 463 C 325 516 318 577 274 604 ' +
    'C 225 634 181 596 156 544 C 129 488 113 458 91 412 ' +
    'C 80 391 72 366 65 338 Z ' +
    'M 212 147 C 274 115 367 124 408 178 ' +
    'C 459 245 407 304 361 334 C 312 365 285 404 263 450 ' +
    'C 248 481 221 476 194 441 C 150 384 127 313 139 245 ' +
    'C 147 201 171 170 212 147 Z'
  );

  // Each variation picks one silhouette and uses it for every exposure.
  const shapes = [
    {
      name: 'Stretched loop',
      outline: 'M 336 62 C 429 56 473 127 466 209 ' +
        'C 457 318 345 379 306 467 C 277 532 263 602 203 608 ' +
        'C 132 615 98 532 112 451 C 124 382 174 326 203 260 ' +
        'C 245 163 238 68 336 62 Z ' +
        'M 339 131 C 294 129 282 193 264 246 ' +
        'C 240 317 196 372 175 437 C 160 484 163 532 189 534 ' +
        'C 220 536 234 482 257 437 C 302 349 384 281 397 208 ' +
        'C 406 157 380 133 339 131 Z',
    },
    {
      name: 'Drifting fold',
      outline: 'M 138 105 C 201 45 359 55 409 119 ' +
        'C 464 190 390 256 325 311 C 276 352 270 380 305 422 ' +
        'C 344 469 390 502 369 550 C 346 601 250 600 199 542 ' +
        'C 145 481 153 398 206 340 C 253 288 324 244 310 214 ' +
        'C 297 188 216 214 160 204 C 107 195 100 141 138 105 Z',
    },
    {
      name: 'Three-lobed petal',
      outline: 'M 259 218 C 209 163 192 90 239 61 C 291 30 369 81 385 160 ' +
        'C 394 202 383 238 360 270 C 423 252 473 295 493 352 ' +
        'C 505 430 462 494 401 478 C 354 464 324 421 306 382 ' +
        'C 289 436 300 518 251 560 C 187 615 77 548 78 460 ' +
        'C 79 360 155 276 242 263 C 272 259 283 246 259 218 Z',
    },
    {
      name: 'Double loop',
      outline: 'M 288 50 C 402 47 475 111 470 202 C 466 267 412 295 386 324 ' +
        'C 409 353 454 388 452 463 C 450 548 367 594 260 589 ' +
        'C 150 584 80 532 82 450 C 84 380 126 351 168 320 ' +
        'C 129 284 85 246 92 173 C 100 88 186 51 288 50 Z ' +
        'M 275 123 C 215 123 161 146 161 191 C 161 237 209 268 270 277 ' +
        'C 336 267 398 226 397 177 C 396 137 340 122 275 123 Z ' +
        'M 269 369 C 203 378 151 416 152 458 C 153 501 207 522 266 523 ' +
        'C 323 524 381 507 382 465 C 384 421 337 380 269 369 Z',
    },
    {
      name: 'Winding ribbon',
      outline: 'M 130 84 C 191 44 299 51 349 109 ' +
        'C 408 177 392 235 311 300 C 236 360 214 404 250 455 ' +
        'C 286 506 372 506 391 549 C 416 608 311 619 239 580 ' +
        'C 125 520 115 425 157 351 C 194 286 300 229 294 179 ' +
        'C 288 128 214 160 161 173 C 111 186 86 113 130 84 Z',
    },
    {
      name: 'Shell',
      outline: 'M 69 212 C 121 134 223 73 362 59 C 448 50 502 91 501 153 ' +
        'C 497 222 427 262 351 277 C 299 289 289 350 344 385 ' +
        'C 416 431 425 503 356 559 C 284 619 164 578 110 504 ' +
        'C 49 414 39 290 69 212 Z',
    },
    {
      name: 'Stretched spindle',
      outline: 'M 278 55 C 348 51 368 117 349 183 ' +
        'C 327 261 302 308 325 375 C 349 444 363 510 317 567 ' +
        'C 280 612 209 609 178 562 C 144 510 164 430 180 373 ' +
        'C 200 298 170 246 164 184 C 156 111 207 60 278 55 Z',
    },
    {
      name: 'Split veil',
      outline: 'M 256 53 C 338 33 418 91 441 178 ' +
        'C 462 260 411 335 400 420 C 389 512 348 589 259 602 ' +
        'C 182 613 118 554 117 474 C 116 414 154 351 150 298 ' +
        'C 145 231 102 91 256 53 Z ' +
        'M 217 152 C 179 190 195 240 197 292 C 199 348 171 414 176 470 ' +
        'C 181 519 211 531 224 484 C 239 426 224 361 247 300 ' +
        'C 270 240 270 189 256 157 C 246 135 234 135 217 152 Z ' +
        'M 337 138 C 303 146 299 216 291 273 C 283 339 254 415 269 464 ' +
        'C 282 509 322 488 340 424 C 355 371 350 319 372 259 ' +
        'C 390 211 374 130 337 138 Z',
    },
    {
      name: 'Soft tendrils',
      outline: 'M 216 90 C 256 48 331 73 346 129 ' +
        'C 364 195 293 272 327 300 C 357 324 390 255 436 269 ' +
        'C 486 284 490 353 443 389 C 399 423 349 386 316 421 ' +
        'C 283 456 311 517 281 568 C 255 612 189 601 168 556 ' +
        'C 150 516 190 463 186 419 C 181 371 116 385 108 336 ' +
        'C 101 290 147 256 179 278 C 209 299 215 335 238 317 ' +
        'C 258 301 216 247 203 207 C 190 166 188 119 216 90 Z',
    },
    {
      name: 'Rippled membrane',
      outline: 'M 263 78 C 344 65 447 109 451 198 ' +
        'C 454 264 395 289 387 350 C 380 407 420 463 378 528 ' +
        'C 337 592 229 606 167 551 C 104 495 139 425 115 362 ' +
        'C 93 305 72 261 98 191 C 123 122 195 89 263 78 Z ' +
        'M 221 193 C 164 211 157 283 178 330 C 194 365 188 406 176 442 ' +
        'C 163 482 198 504 221 471 C 246 436 248 377 231 335 ' +
        'C 211 287 249 259 255 222 C 259 199 242 186 221 193 Z ' +
        'M 317 177 C 287 180 298 224 281 261 C 261 303 252 344 265 385 ' +
        'C 278 427 273 468 296 484 C 324 503 348 467 336 425 ' +
        'C 322 378 302 343 323 295 C 344 248 371 171 317 177 Z',
    },
  ];

  function surface(w, h) {
    const layer = document.createElement('canvas');
    layer.width = w;
    layer.height = h;
    return layer;
  }

  function randomFrom(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  const gray = (value, alpha = 1) => 'rgba(' + value + ',' + value + ',' + value + ',' + alpha + ')';

  function makePaper(tone, ink) {
    const paper = surface(width, height);
    const brush = paper.getContext('2d');
    const pixels = brush.createImageData(width, height);
    const random = randomFrom(13941);
    const direction = Math.sign(ink - tone) || -1;
    for (let y = 0, i = 0; y < height; y++) {
      for (let x = 0; x < width; x++, i += 4) {
        const dx = (x - width * .45) / width;
        const dy = (y - height * .44) / height;
        const vignette = 11 * (dx * dx + dy * dy);
        const fibers = 1.1 * Math.sin(y * .30 + 3 * Math.sin(x * .013));
        const grain = (random() + random() - 1) * 8;
        const value = tone + direction * vignette + fibers + grain;
        pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
        pixels.data[i + 3] = 255;
      }
    }
    brush.putImageData(pixels, 0, 0);
    return paper;
  }

  function makeImpressions(ink, form) {
    const sharp = surface(550, 650);
    const brush = sharp.getContext('2d');
    brush.save();
    brush.clip(form, 'evenodd');

    const wash = brush.createLinearGradient(48, 175, 485, 466);
    wash.addColorStop(0, gray(ink, .94));
    wash.addColorStop(.27, gray(ink, .48));
    wash.addColorStop(.54, gray(ink, .19));
    wash.addColorStop(.78, gray(ink, .66));
    wash.addColorStop(1, gray(ink, .91));
    brush.fillStyle = wash;
    brush.fillRect(0, 0, sharp.width, sharp.height);

    const fold = brush.createRadialGradient(188, 527, 9, 188, 527, 175);
    fold.addColorStop(0, gray(ink, .75));
    fold.addColorStop(.54, gray(ink, .23));
    fold.addColorStop(1, gray(ink, 0));
    brush.fillStyle = fold;
    brush.fillRect(0, 0, sharp.width, sharp.height);

    brush.lineWidth = 16;
    brush.strokeStyle = gray(ink, .35);
    brush.filter = 'blur(8px)';
    brush.stroke(form);
    brush.filter = 'none';
    brush.restore();

    const rim = brush.createLinearGradient(100, 105, 450, 545);
    rim.addColorStop(0, gray(ink, .69));
    rim.addColorStop(.45, gray(ink, .18));
    rim.addColorStop(.75, gray(ink, .47));
    rim.addColorStop(1, gray(ink, .65));
    brush.lineWidth = 1.45;
    brush.strokeStyle = rim;
    brush.stroke(form);

    const pixels = brush.getImageData(0, 0, sharp.width, sharp.height);
    const random = randomFrom(40721);
    for (let i = 3; i < pixels.data.length; i += 4) {
      if (pixels.data[i] > 0) {
        const grain = random();
        pixels.data[i] *= grain > .94 ? 1.40 : .67 + grain * .54;
      }
    }
    brush.putImageData(pixels, 0, 0);

    return [0, 1.9, 4.7, 9].map(blur => {
      if (!blur) return sharp;
      const copy = surface(sharp.width, sharp.height);
      const softBrush = copy.getContext('2d');
      softBrush.filter = 'blur(' + blur + 'px)';
      softBrush.drawImage(sharp, 0, 0);
      return copy;
    });
  }

  // Each number sets the motion of one form through a series of exposures.
  const exposureTimes = [0, .065, .126, .186, .247, .30, .351, .407, .465,
    .529, .596, .666, .732, .782, .821, .852, .885, .929, .970, 1];

  function randomForSeed(seed) {
    let state = 2166136261;
    for (const character of String(seed)) {
      state = Math.imul(state ^ character.charCodeAt(0), 16777619);
    }
    return () => {
      state = (state + 0x6d2b79f5) | 0;
      let mixed = Math.imul(state ^ (state >>> 15), state | 1);
      mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
      return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shapeForSeed(seed, study) {
    if (seed === 0) return { name: 'Organic loop', outline: originalOutline };

    const random = randomForSeed('shape/' + seed);
    const index = Number.isSafeInteger(seed)
      ? ((seed - 1) % shapes.length + shapes.length) % shapes.length
      : Math.floor(random() * shapes.length);
    const shape = study ?? shapes[index];
    const width = .82 + random() * .23;
    const height = .98 + random() * .07;
    const taper = (random() - .5) * .22;
    const skew = (random() - .5) * 18;
    // Adjust the proportions together so the holes follow the outer contour.
    const outline = shape.outline.replace(/(\d+) (\d+)/g, (_, x, y) => {
      const dy = Number(y) - 325;
      const level = dy / 300;
      const warpedX = 275 + (Number(x) - 275) * (width + taper * level) + skew * level;
      return warpedX.toFixed(3) + ' ' + (325 + dy * height).toFixed(3);
    });
    return { name: shape.name, outline };
  }

  function motionForSeed(seed, count) {
    const random = randomForSeed(seed);
    const between = (min, max) => min + (max - min) * random();
    const direction = seed === 0 ? 0 : between(-Math.PI, Math.PI);
    const bend = seed === 0 ? 0 : between(-245, 155);
    const span = seed === 0 ? 1 : between(.69, 1.24);
    const facing = seed === 0 ? 0 : between(-.8, .8);
    const turn = seed === 0 ? 1.53 : between(-1.80, 2.17);
    const size = seed === 0 ? 1 : between(.83, 1.15);
    const scaleRipple = seed === 0 ? 0 : between(-.17, .17);
    const firstPeak = seed === 0 ? .31 : between(.23, .47);
    const lastPeak = seed === 0 ? .83 : between(.63, .89);
    const density = seed === 0 ? 1 : between(.84, 1.16);
    const cos = Math.cos(direction);
    const sin = Math.sin(direction);

    const extraCount = count - exposureTimes.length;
    const gapCount = exposureTimes.length - 1;
    const opacityScale = Math.sqrt(exposureTimes.length / count);

    function imprintAt(t, softness) {
      const arc = Math.sin(Math.PI * t);
      const pulse = (at, spread) => Math.exp(-Math.pow((t - at) / spread, 2));
      const x = span * (696 - 342 * t + (56 + bend) * arc + 13 * Math.sin(7 * t) - width / 2);
      const y = span * (278 + 448 * t - 62 * arc + 19 * Math.sin(8 * t) - height / 2);
      return {
        t,
        x: width / 2 + x * cos - y * sin,
        y: height / 2 + x * sin + y * cos,
        angle: direction - .71 + facing + turn * t + .22 * Math.sin(5.7 * t),
        scale: size * (.70 + .26 * arc + .04 * Math.sin(8 * t) - .06 * t)
          + scaleRipple * Math.sin(t * Math.PI * 2),
        opacity: opacityScale * density * (.09 + .32 * pulse(firstPeak, .14) + .44 * pulse(lastPeak, .16) + .07 * t),
        softness: t < .19 ? 3 : softness,
      };
    }

    return exposureTimes.flatMap((t, index) => {
      const original = imprintAt(t, index % 5 === 0 ? 2 : index % 3 === 0 ? 1 : 0);
      if (index === gapCount) return [original];

      const inGap = Math.round((index + 1) * extraCount / gapCount)
        - Math.round(index * extraCount / gapCount);
      const gap = exposureTimes[index + 1] - t;
      const between = Array.from({ length: inGap }, (_, offset) =>
        imprintAt(t + gap * (offset + 1) / (inGap + 1), 1));
      return [original, ...between];
    });
  }

  function fitImprints(imprints, outline) {
    const coordinates = outline.match(/-?\d+(?:\.\d+)?/g).map(Number);
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    // A Bézier curve stays within the hull of its control points.
    for (const imprint of imprints) {
      const cos = Math.cos(imprint.angle) * imprint.scale;
      const sin = Math.sin(imprint.angle) * imprint.scale;
      for (let i = 0; i < coordinates.length; i += 2) {
        const dx = coordinates[i] - 275;
        const dy = coordinates[i + 1] - 325;
        const x = imprint.x + dx * cos - dy * sin;
        const y = imprint.y + dx * sin + dy * cos;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    const margin = 110;
    const fit = Math.min(1.22, (width - 2 * margin) / (right - left),
      (height - 2 * margin) / (bottom - top));
    return imprints.map(imprint => ({
      ...imprint,
      x: width / 2 + (imprint.x - (left + right) / 2) * fit,
      y: height / 2 + (imprint.y - (top + bottom) / 2) * fit,
      scale: imprint.scale * fit,
    }));
  }


  return { width, height, surface, makePaper, makeImpressions, shapeForSeed, motionForSeed, fitImprints };
})();
