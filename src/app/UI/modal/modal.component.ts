import { Component, EventEmitter, Input, output, Output } from '@angular/core';

@Component({
  selector: 'modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
  standalone: true,
})
export class ModalComponent {
  @Input() title: string = '';
  @Input() showSubmit: boolean = false;

  @Output() submit = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  constructor() {}

  public closeModal() {
    this.close.emit();
  }

  public handleModalSubmit() {
    this.submit.emit();
    this.closeModal();
  }
}
