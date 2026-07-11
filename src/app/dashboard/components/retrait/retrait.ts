import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-retrait',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './retrait.html',
  styleUrls: ['./retrait.css']
})
export class RetraitComponent {
  @Input() retrait: any = { sender: '', receiver: '', montant: '', type_transaction: 'retrait' };
  @Output() retraitSubmit = new EventEmitter<void>();
}