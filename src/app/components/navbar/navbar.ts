import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {

  // Indica si el menú móvil está abierto.
  menuOpen: boolean = false;

  // Abre o cierra el menú.
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  // Cierra el menú.
  closeMenu(): void {
    this.menuOpen = false;
  }
}