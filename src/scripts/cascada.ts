// Cascada de espectro de la portada: el nombre llega como una señal de radio,
// fila a fila, y el puntero deja su propio rastro al pasar.
// Nunca lee píxeles del canvas: los navegadores con protección contra el rastreo
// devuelven datos falsos al hacerlo. Las letras se recortan componiendo capas.

type RGB = [number, number, number];

const PALETA: [number, RGB][] = [
  [0, [14, 23, 88]],
  [0.3, [36, 68, 196]],
  [0.5, [53, 180, 230]],
  [0.68, [255, 176, 46]],
  [0.84, [255, 216, 61]],
  [1, [255, 246, 205]],
];

function color(v: number): RGB {
  const t = Math.min(1, Math.max(0, v));
  const i = Math.max(1, PALETA.findIndex(([p]) => p >= t));
  const [p0, a] = PALETA[i - 1];
  const [p1, b] = PALETA[i];
  const k = (t - p0) / (p1 - p0);
  return [0, 1, 2].map((n) => a[n] + (b[n] - a[n]) * k) as RGB;
}

function capa(ancho: number, alto: number) {
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  return { lienzo, c: lienzo.getContext('2d')! };
}

// Rellena una capa celda a celda; `celda` devuelve [intensidad, opacidad].
function rellenar(c: CanvasRenderingContext2D, celda: (i: number) => [number, number]) {
  const { width, height } = c.canvas;
  const imagen = c.createImageData(width, height);
  for (let i = 0; i < width * height; i++) {
    const [v, a] = celda(i);
    imagen.data.set([...color(v), a * 255], i * 4);
  }
  c.putImageData(imagen, 0, 0);
}

const DURACION = 2600;

function iniciar(caja: HTMLElement) {
  const canvas = caja.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nombre = caja.dataset.nombre!.split('|');

  let cols = 0;
  let filas = 0;
  let celda = 5;
  let senal = capa(1, 1); // dos pantallas de alto: arriba el nombre, y ruido en ambas
  let estela = capa(1, 1);
  let rastro = new Float32Array(0);
  let inicio = 0;
  let avance = 0; // de 0 a 1
  let cuadro = 0;

  function preparar() {
    const ancho = caja.clientWidth;
    const guia = caja.querySelector<HTMLElement>('[data-guia]')!;
    const caja0 = caja.getBoundingClientRect();
    const util = guia.getBoundingClientRect();

    celda = ancho < 640 ? 3 : ancho < 1100 ? 4 : 5;
    const lineas = ancho < 640 ? [nombre[0], ...nombre[1].split(' ')] : nombre;

    const { lienzo, c } = capa(1, 1);
    const fuente = (px: number) => `800 ${px}px "Fira Sans", sans-serif`;
    c.font = fuente(100);
    const maximo = Math.max(...lineas.map((l) => c.measureText(l).width));
    const cuerpo = Math.min(34, (util.width / celda / maximo) * 100);
    const interlinea = cuerpo * 1.16;
    const margen = Math.round(cuerpo * 0.62);

    cols = Math.ceil(ancho / celda);
    filas = Math.round(margen * 2 + interlinea * lineas.length);
    caja.style.setProperty('--celda', `${celda}px`);
    caja.style.height = `${filas * celda}px`;
    canvas.width = lienzo.width = cols;
    canvas.height = lienzo.height = filas;
    canvas.style.width = `${cols * celda}px`;
    canvas.style.height = `${filas * celda}px`;

    c.font = fuente(cuerpo);
    c.textBaseline = 'alphabetic';
    const x = Math.round((util.left - caja0.left) / celda);
    // Dos pasadas para que los bordes de las letras queden firmes.
    for (let pasada = 0; pasada < 2; pasada++)
      lineas.forEach((l, i) => c.fillText(l, x, Math.round(margen + interlinea * i + cuerpo * 0.84)));

    // Las letras se rellenan con señal fuerte.
    const fuerte = capa(cols, filas);
    rellenar(fuerte.c, () => [0.72 + Math.random() * 0.16, 1]);
    fuerte.c.globalCompositeOperation = 'destination-in';
    fuerte.c.drawImage(lienzo, 0, 0);

    // Ruido de fondo, con unas pocas portadoras verticales débiles.
    const portadora = Float32Array.from({ length: cols }, () => (Math.random() < 0.035 ? 0.1 + Math.random() * 0.16 : 0));
    senal = capa(cols, filas * 2);
    rellenar(senal.c, (i) => [Math.random() ** 3 * 0.24 + portadora[i % cols] * Math.random(), 1]);
    senal.c.drawImage(fuerte.lienzo, 0, 0);

    estela = capa(cols, filas);
    rastro = new Float32Array(cols * filas);
  }

  function pintar(conRastro = false) {
    // Al principio se ve solo ruido; la señal entra por arriba y cada fila empuja a las anteriores.
    ctx.drawImage(senal.lienzo, 0, Math.round(avance * filas) - filas);
    if (conRastro) {
      rellenar(estela.c, (i) => [0.2 + rastro[i], Math.min(1, rastro[i] * 2.2)]);
      ctx.globalCompositeOperation = 'lighter'; // el rastro suma luz, también sobre las letras
      ctx.drawImage(estela.lienzo, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  function animar(ahora: number) {
    cuadro = 0;
    if (avance < 1) avance = Math.min(1, (ahora - inicio) / DURACION);
    let hayRastro = false;
    for (let i = 0; i < rastro.length; i++) {
      if (rastro[i] > 0.01) {
        rastro[i] *= 0.94;
        hayRastro = true;
      } else rastro[i] = 0;
    }
    pintar(hayRastro);
    if (hayRastro || avance < 1) cuadro = requestAnimationFrame(animar);
  }

  const despertar = () => {
    if (!cuadro) cuadro = requestAnimationFrame(animar);
  };

  if (!quieto) {
    caja.addEventListener('pointermove', (e) => {
      const { left, top } = caja.getBoundingClientRect();
      const cx = Math.floor((e.clientX - left) / celda);
      const cy = Math.floor((e.clientY - top) / celda);
      for (let dy = -3; dy <= 3; dy++)
        for (let dx = -3; dx <= 3; dx++) {
          const px = cx + dx;
          const py = cy + dy;
          if (px < 0 || py < 0 || px >= cols || py >= filas) continue;
          const fuerza = (0.55 - Math.hypot(dx, dy) * 0.14) * (0.5 + Math.random());
          rastro[py * cols + px] = Math.max(rastro[py * cols + px], fuerza);
        }
      despertar();
    });
  }

  let anchoPrevio = 0;
  new ResizeObserver(() => {
    if (caja.clientWidth === anchoPrevio) return;
    const primera = anchoPrevio === 0;
    anchoPrevio = caja.clientWidth;
    preparar();
    if (primera && !quieto) {
      inicio = performance.now();
      despertar();
    } else {
      avance = 1;
      pintar();
    }
  }).observe(caja);
}

const caja = document.querySelector<HTMLElement>('[data-cascada]');
if (caja) document.fonts.load('800 40px "Fira Sans"').finally(() => iniciar(caja));
