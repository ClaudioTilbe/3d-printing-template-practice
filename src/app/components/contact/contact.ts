
import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})

export class Contact {

  sendWhatsApp(event: SubmitEvent): void {
    event.preventDefault();

    const form = event.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const name = formData.get('name')?.toString().trim() ?? '';
    const email = formData.get('email')?.toString().trim() ?? '';
    const service = formData.get('service')?.toString() ?? '';
    const message = formData.get('message')?.toString().trim() ?? '';

    // Número de WhatsApp en formato internacional.
    // Reemplazar por el número real del emprendimiento.
    const phoneNumber = '59899000000';

    const whatsappMessage = `
Hola, FORM3D. Me gustaría realizar una consulta.

*Nombre:* ${name}
*Correo electrónico:* ${email}
*Servicio:* ${service}

*Descripción del proyecto:*
${message}

Quedo a la espera de su respuesta. ¡Muchas gracias!
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);

    const whatsappUrl =
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

}
