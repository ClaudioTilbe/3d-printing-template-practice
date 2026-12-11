import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-process',
  imports: [RevealDirective],
  templateUrl: './process.html',
  styleUrl: './process.scss'
})

export class Process {}