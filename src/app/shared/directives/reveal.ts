
import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnDestroy
} from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit, OnDestroy {

  // Dirección desde la que aparecerá el elemento.
  @Input('appReveal') direction: RevealDirection = 'up';

  // Retraso antes de iniciar la animación.
  @Input() revealDelay = 0;

  // Determina si la animación espera a que el elemento entre en pantalla.
  // Si es false, se ejecuta al cargar la página.
  @Input() revealOnScroll = false;

  // Punto de activación de ScrollTrigger.
  @Input() revealStart = 'top 85%';

  // Duración de la animación.
  @Input() revealDuration = 0.8;

  private animation?: gsap.core.Tween;

  constructor(private elementRef: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {

    const element = this.elementRef.nativeElement;

    // Respetar la preferencia del usuario de reducir movimiento.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(element, {
        clearProps: 'all'
      });
      return;
    }

    // Distancia inicial según la dirección seleccionada.
    const initialState = this.getInitialState();

    // Estado final compartido por todas las animaciones.
    const finalState = {
      autoAlpha: 1,
      x: 0,
      y: 0,
      scale: 1
    };

    this.animation = gsap.fromTo(
      element,
      initialState,
      {
        ...finalState,
        duration: this.revealDuration,
        delay: this.revealDelay,
        ease: 'power3.out',

        // Si está activado, espera a que el elemento entre en pantalla.
        ...(this.revealOnScroll && {
          scrollTrigger: {
            trigger: element,
            start: this.revealStart,
            once: true
          }
        })
      }
    );

    // Recalcular las posiciones cuando todos los recursos hayan cargado.
    if (this.revealOnScroll) {
      if (document.readyState === 'complete') {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      } else {
        window.addEventListener('load', this.refreshTriggers, { once: true });
      }
    }
  }

  // Actualizar las posiciones y los puntos de activación de ScrollTrigger.
  private refreshTriggers = (): void => {
    ScrollTrigger.refresh();
  };

  private getInitialState(): gsap.TweenVars {
    switch (this.direction) {
      case 'up':
        return { autoAlpha: 0, y: 80 };

      case 'down':
        return { autoAlpha: 0, y: -80 };

      case 'left':
        return { autoAlpha: 0, x: -80 };

      case 'right':
        return { autoAlpha: 0, x: 80 };

      case 'scale':
        return { autoAlpha: 0, scale: 0.85 };

      case 'fade':
        return { autoAlpha: 0 };

      default:
        return { autoAlpha: 0, y: 80 };
    }
  }

  ngOnDestroy(): void {

    // Eliminar el listener si el componente se destruye antes de cargar la página.
    window.removeEventListener('load', this.refreshTriggers);

    // Limpiar la animación y su ScrollTrigger asociado.
    this.animation?.scrollTrigger?.kill();
    this.animation?.kill();
  }
}
