function montarCronologia(gsap, ScrollTrigger, panel, publicar, espacioSuperior, total) {
  const uno = (selector) => panel.querySelector(selector);
  const varios = (selector) => panel.querySelectorAll(selector);
  const camino = uno('[data-camino]');
  const tractor = uno('[data-tractor]');
  const ruedas = varios('[data-rueda]');
  const humo = uno('[data-humo]');
  const linea = gsap.timeline({ paused: true, defaults: { ease: 'none' } });

  // El inicio de cada tramo coincide con su rótulo, también al retroceder.
  linea
    .to(tractor, { motionPath: { path: camino }, duration: total }, 0)
    .to(ruedas, { rotation: (i) => camino.getTotalLength() / (i === 0 ? 13 : 9) * 180 / Math.PI,
      transformOrigin: '50% 50%', duration: total }, 0)
    .to(uno('[data-nubes]'), { x: 24, duration: total }, 0)
    .to(uno('[data-cielo-tarde]'), { opacity: 1, duration: 4, ease: 'sine.inOut' }, 1)
    .to(uno('[data-sol]'), { x: 537, duration: total }, 0)
    .to(uno('[data-sol]'), { keyframes: [
      { y: -34, duration: 2.25, ease: 'sine.out' },
      { y: 33, duration: 2.75, ease: 'sine.in' },
    ] }, 0)
    .from(varios('[data-brote]'), { scale: .54, transformOrigin: '50% 100%', stagger: .1, duration: .78, ease: 'power2.out' }, 0)
    .from(uno('[data-cosecha]'), { y: 8, opacity: .32, duration: .64, ease: 'power2.out' }, .95)
    .from(uno('[data-cajas]'), { y: 7, opacity: .32, duration: .65, ease: 'power2.out' }, 1.95)
    .to(uno('[data-camion]'), { x: '+=52', y: '-=2', duration: 1.15, ease: 'sine.inOut' }, 2.92)
    .to(uno('[data-luz]'), { opacity: 1, duration: .55, ease: 'sine.out' }, 3.97);

  for (const inicio of [.4, 1.55, 2.7, 3.85]) {
    linea.fromTo(humo, { x: 0, y: 0, opacity: 0 }, {
      keyframes: [
        { x: -3, y: -6, opacity: .7, duration: .22 },
        { x: -12, y: -13, opacity: 0, duration: .34 },
      ],
      immediateRender: false,
    }, inicio);
  }

  return ScrollTrigger.create({
    id: 'recorrido-hoya',
    trigger: panel,
    animation: linea,
    pin: true,
    scrub: true,
    start: () => `top ${espacioSuperior()}px`,
    end: () => `+=${Math.round(Math.min(345, Math.max(155, window.innerHeight * .31)) * total)}`,
    refreshPriority: 1,
    onUpdate: ({ progress }) => publicar(Math.min(total - 1, Math.floor(total * progress))),
    onRefresh: ({ progress }) => publicar(Math.min(total - 1, Math.floor(total * progress))),
  });
}

export function prepararRecorrido(gsap, ScrollTrigger, panel, cabecera) {
  const etapas = [...panel.querySelectorAll('[data-etapa]')];
  const hitos = [...panel.querySelectorAll('[data-hito]')];
  const seccion = panel.closest('section');
  const encabezado = seccion.querySelector('.recorrido-encabezado');
  const posterior = seccion.nextElementSibling;
  const padreOriginal = panel.parentElement;
  const visual = window.visualViewport;
  const margenCabecera = () => cabecera.offsetHeight + 12;
  const espacioSuperior = () => margenCabecera() +
    Math.max(0, Math.round((window.innerHeight - margenCabecera() - panel.offsetHeight) * .43));
  const cabe = () => {
    const ampliado = visual?.scale > 1.02;
    if (ampliado && visual.width < panel.offsetWidth) return false;
    return (ampliado ? visual.height : window.innerHeight)
      >= margenCabecera() + Math.max(panel.offsetHeight, panel.scrollHeight) + 14;
  };
  // CSSPlugin puede normalizar un translate SVG a matriz al revertir; conservamos el original.
  const atributos = ['transform', 'data-svg-origin'];
  const originales = [...panel.querySelectorAll('[data-tractor], [data-rueda], [data-humo], [data-nubes], [data-brote], [data-cosecha], [data-cajas], [data-camion], [data-sol]')]
    .map((nodo) => [nodo, atributos.map((atributo) => nodo.getAttribute(atributo))]);
  let indice = -1;
  let contexto;
  let disparador;
  let cancelado = false;
  let ultimoScrollConPin = window.scrollY;
  let alturaCabecera = cabecera.offsetHeight;

  function registrarScroll() {
    if (contexto && panel.parentElement !== padreOriginal) ultimoScrollConPin = window.scrollY;
  }

  function publicar(siguiente) {
    if (siguiente === indice) return;
    if (indice >= 0) {
      etapas[indice].removeAttribute('data-actual');
      hitos[indice].removeAttribute('data-actual');
    }
    indice = siguiente;
    if (indice >= 0) {
      etapas[indice].setAttribute('data-actual', '');
      hitos[indice].setAttribute('data-actual', '');
    }
  }

  // No recolocar a quien ya se ha alejado de su ancla mientras se cargaba GSAP.
  function anclaVisiblePosterior(espaciado = 0) {
    const destino = document.getElementById(location.hash.slice(1));
    if (!destino || !(panel.compareDocumentPosition(destino) & Node.DOCUMENT_POSITION_FOLLOWING)) return null;
    const top = destino.getBoundingClientRect().top + espaciado;
    const margen = parseFloat(getComputedStyle(destino).scrollMarginTop) || margenCabecera();
    return top >= margen - 24 && top <= margen + 25 ? destino : null;
  }

  // Si el recorrido ya quedó atrás, compensar solo el cambio de altura, sin entrar en el pin.
  function posicionPosterior(espaciado = 0) {
    return posterior && seccion.getBoundingClientRect().bottom + espaciado <= margenCabecera()
      ? posterior.getBoundingClientRect().top + espaciado
      : null;
  }

  function restaurarPosterior(top) {
    window.scrollBy({ top: posterior.getBoundingClientRect().top - top, behavior: 'instant' });
  }

  function progresoDeLectura() {
    const techo = margenCabecera();
    const suelo = window.innerHeight;
    const linea = techo + Math.min(72, (suelo - techo) * .16);
    const zona = seccion.getBoundingClientRect();
    // Mientras la línea de lectura esté en el título o la introducción, no forzar una etapa.
    if (linea <= encabezado.getBoundingClientRect().bottom || linea > zona.bottom) return null;
    let lectura = null;
    let menorDistancia = Infinity;

    etapas.forEach((etapa, i) => {
      const top = etapa.querySelector('h3').getBoundingClientRect().top;
      const bottom = etapa.querySelector('p').getBoundingClientRect().bottom;
      const inicio = Math.max(top, techo);
      const fin = Math.min(bottom, suelo);
      if (fin - inicio < 20) return;
      const distancia = Math.max(inicio - linea, linea - fin, 0);
      if (distancia > 32 || distancia >= menorDistancia) return;
      const fraccion = Math.max(.18, Math.min(.82, (linea - top) / (bottom - top)));
      lectura = (i + fraccion) / etapas.length;
      menorDistancia = distancia;
    });
    return lectura;
  }

  function quitar(restaurar) {
    if (!contexto) return;
    // GSAP puede retirar el espaciador antes de este cleanup y el navegador limitar el scroll.
    const desmontadoPorGsap = disparador && panel.parentElement === padreOriginal;
    const y = desmontadoPorGsap ? ultimoScrollConPin : window.scrollY;
    const enTramo = disparador && y >= disparador.start && y < disparador.end;
    const espaciado = desmontadoPorGsap ? disparador.end - disparador.start + window.scrollY - y : 0;
    const destino = restaurar && (anclaVisiblePosterior(espaciado) ||
      (enTramo && (panel.contains(document.activeElement) ? document.activeElement : etapas[indice])));
    const posicion = restaurar && !destino ? posicionPosterior(espaciado) : null;
    contexto.revert();
    contexto = disparador = undefined;
    for (const [nodo, valores] of originales) atributos.forEach((atributo, i) => {
      if (valores[i] === null) nodo.removeAttribute(atributo);
      else nodo.setAttribute(atributo, valores[i]);
    });
    panel.removeAttribute('data-animado');
    publicar(-1);
    if (destino || posicion !== null) queueMicrotask(() => {
      if (contexto || !panel.isConnected) return;
      if (destino) destino.scrollIntoView({ behavior: 'instant' });
      else restaurarPosterior(posicion);
    });
  }

  function medir() {
    if (cancelado || !panel.isConnected) return;
    if (contexto) {
      if (!cabe()) quitar(true);
      return;
    }

    const destino = anclaVisiblePosterior();
    const posicion = destino ? null : posicionPosterior();
    const lectura = destino || posicion !== null ? null : progresoDeLectura();
    panel.setAttribute('data-animado', '');
    if (!cabe()) {
      panel.removeAttribute('data-animado');
      return;
    }
    publicar(0);
    contexto = gsap.context(() => {}, panel);
    try {
      contexto.add(() => { disparador = montarCronologia(gsap, ScrollTrigger, panel, publicar, espacioSuperior, etapas.length); });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      if (destino) destino.scrollIntoView({ behavior: 'instant' });
      else if (posicion !== null) restaurarPosterior(posicion);
      else if (lectura !== null) window.scrollTo({
        top: disparador.start + lectura * (disparador.end - disparador.start),
        behavior: 'instant',
      });
      ScrollTrigger.update();
      registrarScroll();
    } catch {
      quitar(false);
    }
  }

  const observar = new ResizeObserver((entradas) => {
    if (entradas.some(({ target }) => target === cabecera) && alturaCabecera !== cabecera.offsetHeight) {
      alturaCabecera = cabecera.offsetHeight;
      const anterior = disparador;
      medir();
      if (anterior && anterior === disparador) ScrollTrigger.refresh();
    } else if (contexto && !cabe()) {
      quitar(true);
    }
  });
  observar.observe(panel);
  observar.observe(cabecera);
  window.addEventListener('scroll', registrarScroll, { passive: true });
  window.addEventListener('resize', medir);
  visual?.addEventListener('resize', medir);
  document.fonts?.ready.then(medir);
  // Iniciar fuera del contexto de matchMedia: el tamaño puede cambiar sin que cambie la consulta.
  queueMicrotask(medir);

  return (restaurar) => {
    cancelado = true;
    observar.disconnect();
    window.removeEventListener('scroll', registrarScroll);
    window.removeEventListener('resize', medir);
    visual?.removeEventListener('resize', medir);
    quitar(restaurar);
  };
}
