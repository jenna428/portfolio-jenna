import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-top-bar',
  standalone: false,
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.scss',
})
export class TopBar {
  sections = [ 'About', 'Skills', 'Projects', 'Contact']
  selected = signal('About')

  select(section: string){
    this.selected.set(section);
  }
}
