// Comportamentos da marca, sem dependências. Cada função devolve outra que a desliga.

/** Falso para quem pediu menos movimento no sistema (e onde não há como saber, como nos testes). */
export const motionAllowed = () =>
  typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tema actual: 'papel' ou 'planta'. Com argumento, muda-o e guarda a escolha no navegador. */
export function theme(next) {
  const root = document.documentElement;
  if (next) {
    root.dataset.theme = next;
    try {
      localStorage.setItem('devjucs.theme', next);
    } catch {
      // Sem armazenamento, o tema vale só para esta visita.
    }
  }
  return root.dataset.theme ?? 'papel';
}

/** Repõe o tema guardado. Chamar o mais cedo possível. */
export function restoreTheme() {
  try {
    const saved = localStorage.getItem('devjucs.theme');
    if (saved === 'papel' || saved === 'planta') document.documentElement.dataset.theme = saved;
  } catch {
    // Sem armazenamento, fica o tema da página.
  }
}

/** Anima .dj-reveal, .dj-section-title e .dj-bracket na primeira vez que aparecem no ecrã. */
export function reveal(root = document) {
  if (!motionAllowed()) return () => {};
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove('is-pending');
        observer.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const element of root.querySelectorAll('.dj-reveal, .dj-section-title, .dj-bracket')) {
    // O que já está visível não se esconde para voltar a aparecer.
    if (element.getBoundingClientRect().top < innerHeight) continue;
    element.classList.add('is-pending');
    observer.observe(element);
  }
  return () => observer.disconnect();
}

/** Actualiza --progress nas .dj-ruler (página) e nas .dj-timeline (o próprio elemento). */
export function scrollProgress(root = document) {
  const clamp = (value) => Math.min(1, Math.max(0, value)).toFixed(4);
  let frame = 0;

  const update = () => {
    frame = 0;
    const room = document.documentElement.scrollHeight - innerHeight;
    for (const ruler of root.querySelectorAll('.dj-ruler'))
      ruler.style.setProperty('--progress', clamp(room > 0 ? scrollY / room : 0));

    const line = innerHeight * 0.62;
    for (const timeline of root.querySelectorAll('.dj-timeline')) {
      const { top, height } = timeline.getBoundingClientRect();
      timeline.style.setProperty('--progress', clamp((line - top) / (height || 1)));
      for (const item of timeline.children)
        item.classList.toggle('is-reached', item.getBoundingClientRect().top <= line);
    }
  };
  const schedule = () => (frame ||= requestAnimationFrame(update));

  update();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
  };
}

/** Mira com coordenadas que segue o rato dentro de `area` (que deve ter position: relative). */
export function crosshair(area) {
  const CELL = 40; // --grid-step
  const layer = document.createElement('div');
  layer.className = 'dj-crosshair';
  layer.setAttribute('aria-hidden', 'true');
  const [cell, vertical, horizontal, label] = Array.from({ length: 4 }, () =>
    layer.appendChild(document.createElement('div')),
  );
  area.prepend(layer);

  const format = (value) => String(Math.round(value)).padStart(3, '0');
  const move = (event) => {
    if (event.pointerType === 'touch') return;
    const box = layer.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    // A grelha começa no canto da página, não no desta área.
    const cellX = Math.floor(event.pageX / CELL) * CELL - box.left - scrollX;
    const cellY = Math.floor(event.pageY / CELL) * CELL - box.top - scrollY;
    cell.style.transform = `translate(${cellX}px, ${cellY}px)`;
    vertical.style.transform = `translateX(${x}px)`;
    horizontal.style.transform = `translateY(${y}px)`;
    label.textContent = `X ${format(x)} Y ${format(y)}`;
    label.style.transform = `translate(${x > box.width - 120 ? x - 104 : x + 10}px, ${y < 26 ? y + 8 : y - 24}px)`;
    layer.classList.add('is-active');
  };
  const leave = () => layer.classList.remove('is-active');
  area.addEventListener('pointermove', move);
  area.addEventListener('pointerleave', leave);
  return () => {
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', leave);
    layer.remove();
  };
}

/** Traços para as placas da pilha, num plano de 170 × 170 centrado em 0,0. */
export const DRAWINGS = {
  ecra: 'M-64-64H64V64H-64ZM-64-44H64M-24-44V64M-10-28H50M-10-14H34M-10 4H20V48H-10ZM28 4H54V48H28ZM-54-30H-34M-54-18H-34M-54-6H-34',
  servicos:
    'M-20-20H20V20H-20ZM-66-62H-40V-36H-66ZM40-62H66V-36H40ZM-66 36H-40V62H-66ZM40 36H66V62H40ZM-53-36V0H-20M53-36V0H20M-53 36V0M53 36V0',
  circulos:
    'M-66 0A66 66 0 1 0 66 0A66 66 0 1 0-66 0M-43 0A43 43 0 1 0 43 0A43 43 0 1 0-43 0M-20 0A20 20 0 1 0 20 0A20 20 0 1 0-20 0M-78 0H78M0-78V78',
  tabela: 'M-62-62H62V62H-62ZM-62-38H62M-62-13H62M-62 12H62M-62 37H62M-22-62V62M22-62V62',
  modulos:
    'M-64-64H-8V-8H-64ZM8-64H64V-8H8ZM-64 8H-8V64H-64ZM8 8H64V64H8ZM-8-36H8M-8 36H8M-36-8V8M36-8V8',
  generico: 'M-60-60H60V60H-60ZM-60-60 60 60M60-60-60 60',
};

/**
 * Pilha de camadas em vista explodida dentro de `element`.
 * layers: [{ name, drawing? }], de cima para baixo. onSelect recebe o índice escolhido.
 * Devolve { select, toggle }; toggle() monta ou separa as placas e diz se ficaram separadas.
 */
export function stack(element, layers, onSelect = () => {}) {
  const TOP = 94;
  const BOTTOM = 110;
  const steps = layers.length - 1;
  const spread = Math.min(84, 336 / (steps || 1));
  const height = TOP + steps * spread + BOTTOM;
  const middle = TOP + (steps * spread) / 2;
  let exploded = true;

  const svgNode = (name, attributes, parent) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return parent ? parent.appendChild(node) : node;
  };
  const svg = svgNode('svg', { viewBox: `0 0 520 ${height}`, 'aria-hidden': 'true' });

  for (const x of [10, 350]) svgNode('line', { x1: x, x2: x, y1: TOP, y2: height - BOTTOM }, svg);

  const plates = layers.map(({ drawing }) => {
    const plate = svgNode('g', {});
    const path = (part, d) => svgNode('path', { 'data-part': part, d }, plate);
    path('side', 'M-170 0 0 85V99L-170 14Z');
    path('side', 'M170 0 0 85V99L170 14Z');
    path('face', 'M0-85 170 0 0 85-170 0Z');
    path('drawing', drawing ?? DRAWINGS.generico).setAttribute(
      'transform',
      'matrix(1 .5 -1 .5 0 0)',
    );
    return plate;
  });
  // As placas de baixo desenham-se primeiro.
  svg.append(...[...plates].reverse());

  const labels = layers.map(({ name }, index) => {
    const label = document.createElement('button');
    label.type = 'button';
    label.textContent = `${String(index + 1).padStart(2, '0')} ${name}`;
    return label;
  });

  const select = (selected) => {
    plates.forEach((plate, index) => plate.classList.toggle('is-selected', index === selected));
    labels.forEach((label, index) =>
      label.setAttribute('aria-pressed', String(index === selected)),
    );
    onSelect(selected);
  };
  const toggle = (next = !exploded) => {
    exploded = next;
    layers.forEach((_, index) => {
      const y = middle + (index - steps / 2) * (exploded ? spread : spread / 2);
      plates[index].style.transform = `translate(180px, ${y}px)`;
      labels[index].style.top = `${(y / height) * 100}%`;
    });
    return exploded;
  };

  layers.forEach((_, index) => {
    for (const type of ['mouseenter', 'click']) {
      plates[index].addEventListener(type, () => select(index));
      labels[index].addEventListener(type, () => select(index));
    }
    labels[index].addEventListener('focus', () => select(index));
  });

  element.classList.add('dj-stack');
  element.replaceChildren(svg, ...labels);
  toggle(true);
  select(0);
  return { select, toggle };
}
