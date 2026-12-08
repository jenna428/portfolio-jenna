import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit, OnDestroy {
  private timer?: ReturnType<typeof setInterval>

  text = 'Desenvolvedora Full-Stack \n Graduada em Ciência da Computação'

  displayed = signal('');

  ngOnInit(): void {
    let i = 0;

    this.timer = setInterval(() => {
      this.displayed.set(this.text.slice(0, ++i));
      if(i >= this.text.length) clearInterval(this.timer)
    }, 25)
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
