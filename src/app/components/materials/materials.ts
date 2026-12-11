import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-materials',
  imports: [RevealDirective],
  templateUrl: './materials.html',
  styleUrl: './materials.scss'
})

export class Materials {}