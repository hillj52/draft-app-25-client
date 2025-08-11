import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  Input,
} from '@angular/core';

@Directive({
  selector: '[appCard]',
  standalone: true,
})
export class CardDirective {
  @Input('appCard') handleClick: () => void = () => {};

  constructor(private el: ElementRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return 'card';
  }

  @HostListener('click')
  onClick() {
    this.handleClick();
  }
}
