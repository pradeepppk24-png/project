import { Directive, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
})
export class ConfirmClick {
  @Input() appConfirm = 'Are you sure?';
  @Output() confirmed = new EventEmitter<void>();

  @HostListener('click')
  confirm(): void {
    if (window.confirm(this.appConfirm)) {
      this.confirmed.emit();
    }
  }
}
