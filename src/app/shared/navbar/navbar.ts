import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { defaultNavLinks } from '../../../libs/navbar';
import { LucideAngularModule, Gem } from 'lucide-angular';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly Gem = Gem;
  
  /**
   * navLinks
   * The navigation links for the navbar.
   * 
   * @type {NavLink[]}
   * @memberof Navbar
   */
  protected readonly navLinks = defaultNavLinks();

  toggleMenu(): void {

  }
}
