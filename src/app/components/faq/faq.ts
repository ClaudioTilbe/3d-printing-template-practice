import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-faq',
  imports: [RevealDirective],
  templateUrl: './faq.html',
  styleUrl: './faq.scss'
})
export class Faq {

  activeIndex: number | null = 0;

  questions = [
    {
      question: '¿Necesito tener un modelo 3D para solicitar una impresión?',
      answer:
        'No necesariamente. Podés enviarnos una idea, un dibujo, una imagen o una referencia. Podemos evaluar si es posible desarrollar el modelo 3D antes de fabricarlo.'
    },
    {
      question: '¿Qué formatos de archivos pueden utilizar?',
      answer:
        'Podemos trabajar con formatos habituales de fabricación 3D, como STL, OBJ y 3MF. Si tenés otro formato, podemos revisar si es compatible.'
    },
    {
      question: '¿Cuánto demora una impresión 3D?',
      answer:
        'Depende del tamaño, la complejidad de la pieza, el material y la configuración de impresión. Evaluamos cada proyecto para darte un plazo estimado.'
    },
    {
      question: '¿Puedo elegir el color y el material?',
      answer:
        'Sí. Las opciones dependen de los materiales disponibles y de las características que necesite tu pieza. Podemos asesorarte para elegir la alternativa adecuada.'
    },
    {
      question: '¿Cómo se calcula el presupuesto?',
      answer:
        'El presupuesto depende principalmente del material, el volumen de impresión, el tiempo de fabricación y la complejidad del diseño. Podés enviarnos tu proyecto para evaluarlo.'
    }
  ];

  toggleQuestion(index: number): void {
    this.activeIndex =
      this.activeIndex === index ? null : index;
  }
}