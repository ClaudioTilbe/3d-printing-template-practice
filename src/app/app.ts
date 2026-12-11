import { Component } from '@angular/core';

// Components
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Services } from './components/services/services';
import { Process } from './components/process/process';
import { Materials } from './components/materials/materials';
import { About } from './components/about/about';
import { Faq } from './components/faq/faq';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    Services,
    Process,
    Materials,
    About,
    Faq,
    Contact,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {

}