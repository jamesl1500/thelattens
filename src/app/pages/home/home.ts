/**
 * Home page component.
 * 
 * Path: src/app/pages/home/home.ts
 * 
 * Imports
 * ----------------------------------
 * Component - Angular core component decorator.
 * Title - Service for managing the document title.
 * Meta - Service for managing meta tags.
 * 
 * Component Metadata
 * ----------------------------------
 * selector: 'app-home' - The HTML tag for this component.
 * imports: [ Title, Meta ] - The services for managing the document title and meta tags.
 * 
 * templateUrl: './home.html' - The HTML template for this component.
 * styleUrl: './home.scss' - The SCSS styles for this component.
 * 
 * Class Definition
 * ----------------------------------
 * Home - The class representing the home page component.
 * 
 * @export
 * @class Home
 * @component Home
 */
import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})

/**
 * Home Component Class
 * 
 * This class defines the Home component for the application.
 * 
 * @export
 * @class Home
 */
export class Home {

  /**
   * title
   * The title of the home page.
   * 
   * @type {string}
   * @memberof Home
   */
  protected readonly title: string = 'Welcome | The Lattens Wedding';

  /**
   * description
   * A brief description for the home page.
   * 
   * @type {string}
   * @memberof Home
   */
  protected readonly description: string = 'Welcome to the wedding website for James and Mikaela. We are so excited to share our special day with you!';

  /**
   * Constructor
   * 
   * Initializes the Home component.
   * 
   * @memberof Home
   */
  constructor(private titleService: Title, private meta: Meta) {
    // Dynamic meta 
    this.titleService.setTitle(this.title);
    this.meta.updateTag({ name: 'description', content: this.description });
  }
   
}
