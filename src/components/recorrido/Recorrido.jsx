import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { recorrido } from './contenido.js';
import { IlustracionRecorrido } from './IlustracionRecorrido.jsx';
import './recorrido.css';

export function Recorrido() {
  const { serie, titulo, texto, etapas, salto } = recorrido;
  const panelRef = useRef(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const seccion = panel.parentElement;
    // App renders the sticky site header as a sibling of its main landmark.
    const cabecera = seccion.closest('main')?.parentElement?.querySelector(':scope > header');
    const actualizarMargen = () => {
      if (cabecera) seccion.style.setProperty('--recorrido-cabecera', `${cabecera.offsetHeight}px`);
    };
    actualizarMargen();
    const observador = cabecera && new ResizeObserver(actualizarMargen);
    observador?.observe(cabecera);

    let cancelado = false;
    let desactivar;
    // Let Home land on the initial hash (first frame) while the static view is intact.
    let inicio;
    const frame = requestAnimationFrame(() => {
      inicio = requestAnimationFrame(() => {
        import('./activarRecorrido.js')
          .then(({ activarRecorrido }) => {
            if (!cancelado) desactivar = activarRecorrido(panel, cabecera);
          })
          .catch(() => { /* The ordered list and illustration remain usable. */ });
      });
    });

    return () => {
      cancelado = true;
      cancelAnimationFrame(frame);
      if (inicio !== undefined) cancelAnimationFrame(inicio);
      desactivar?.();
      observador?.disconnect();
      seccion.style.removeProperty('--recorrido-cabecera');
    };
  }, []);

  return (
    <section className="recorrido" id="recorrido" lang="es" tabIndex={-1} aria-labelledby="titulo-recorrido">
      <div className="recorrido-marco recorrido-encabezado">
        <div>
          <p className="recorrido-rotulo">{serie}</p>
          <h2 id="titulo-recorrido">{titulo}</h2>
        </div>
        <p>{texto}</p>
      </div>
      <div className="recorrido-marco recorrido-panel" data-recorrido-panel ref={panelRef}>
        <div className="recorrido-escena">
          <IlustracionRecorrido />
        </div>
        <div className="recorrido-guia">
          <div className="recorrido-hitos" aria-hidden="true">
            {etapas.map(({ id }) => <span key={id} data-hito={id} />)}
          </div>
          <ol className="recorrido-lista" role="list">
            {etapas.map(({ id, titulo, texto }, indice) => (
              <li key={id} data-etapa={id}>
                <span className="recorrido-numero" aria-hidden="true">{String(indice + 1).padStart(2, '0')} / 05</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
          <Link className="recorrido-salto" to="#productes">{salto}<span aria-hidden="true">↘</span></Link>
        </div>
      </div>
    </section>
  );
}
