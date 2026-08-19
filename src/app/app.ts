import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { Footer } from './footer/footer';
import { Categories } from './categories/categories';
import { FeaturedProducts } from './featured-products/featured-products';
import { WhyChooseUs } from './why-choose-us/why-choose-us';
import { Testimonials } from './testimonials/testimonials';
import { VehicleFinder } from './vehicle-finder/vehicle-finder';

@Component({
  selector: 'app-root',

  imports: [
    RouterOutlet,
    Navbar,
    Hero,
    Categories,
    FeaturedProducts,
    WhyChooseUs,
    Testimonials,
    VehicleFinder,
    Footer
  ],

  templateUrl: './app.html',

  styleUrl: './app.css'
})
export class App {

  protected readonly title =
    signal('Auto_parts');

}