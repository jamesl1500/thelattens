/**
 * Footer component.
 * 
 * Path: src/app/shared/footer/footer.ts
 * 
 * Imports
 * ----------------------------------
 * Component - Angular core component decorator.
 * 
 * Component Metadata
 * ----------------------------------
 * selector: 'app-footer' - The HTML tag for this component.
 * 
 * templateUrl: './footer.html' - The HTML template for this component.
 * styleUrl: './footer.scss' - The SCSS styles for this component.
 * 
 * Class Definition
 * ----------------------------------
 * Footer - The class representing the footer component.
 * 
 * @export
 * @class Footer
 * @component Footer
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})

/**
 * Footer Component Class
 * 
 * This class defines the Footer component for the application.
 * Displays copyright information and social links.
 * 
 * @export
 * @class Footer
 */
export class Footer {
  
  /**
   * currentYear
   * The current year for the copyright notice.
   * 
   * @type {number}
   * @memberof Footer
   */
  protected readonly currentYear: number = new Date().getFullYear();
}
