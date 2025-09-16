import { Directive, ElementRef, Input, AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appAutoFocus]',
  standalone: true
})
export class AutoFocusDirective implements AfterViewInit, OnChanges {
  @Input() appAutoFocus: boolean = true;
  @Input() delay: number = 0;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    if (this.appAutoFocus) {
      this.focus();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['appAutoFocus'] && changes['appAutoFocus'].currentValue) {
      this.focus();
    }
  }

  private focus(): void {
    if (this.delay > 0) {
      setTimeout(() => {
        this.elementRef.nativeElement.focus();
      }, this.delay);
    } else {
      // Use setTimeout to ensure the element is rendered
      setTimeout(() => {
        this.elementRef.nativeElement.focus();
      }, 0);
    }
  }
}
