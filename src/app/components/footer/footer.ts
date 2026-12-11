import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-footer',
  imports: [RevealDirective],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})

export class Footer {

  currentYear = new Date().getFullYear();

}