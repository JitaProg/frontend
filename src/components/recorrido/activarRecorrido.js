import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { prepararRecorrido } from './recorrido-motion.js';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export function activarRecorrido(panel, cabecera) {
  if (!cabecera) return undefined;

  const media = gsap.matchMedia(panel);
  let desmontando = false;
  try {
    media.add('(prefers-reduced-motion: no-preference) and (min-height: 33rem)', () => {
      const quitar = prepararRecorrido(gsap, ScrollTrigger, panel, cabecera);
      return () => quitar(!desmontando);
    });
  } catch (error) {
    desmontando = true;
    media.revert();
    throw error;
  }
  return () => {
    desmontando = true;
    media.revert();
  };
}
