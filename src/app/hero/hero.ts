import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {

  mouseMove(event: MouseEvent) {

    const hero = event.currentTarget as HTMLElement;

    const rect = hero.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    hero.style.setProperty(
      '--mouse-x',
      `${x * 12}deg`
    );

    hero.style.setProperty(
      '--mouse-y',
      `${y * -12}deg`
    );
  }

  mouseLeave(event: MouseEvent) {

    const hero = event.currentTarget as HTMLElement;

    hero.style.setProperty(
      '--mouse-x',
      '0deg'
    );

    hero.style.setProperty(
      '--mouse-y',
      '0deg'
    );
  }
}