import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appInputStyle]',
})
export class InputStyle {
  constructor() {}
  
  el = inject(ElementRef);

  @HostListener('focus')
  onFocus() {
    this.el.nativeElement.style.borderColor = '#172281';
  }

  @HostListener('blur')
  onBlur() {
    this.el.nativeElement.style.borderColor = '#d1d5db';
  }

}
