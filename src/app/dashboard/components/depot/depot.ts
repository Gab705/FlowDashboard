import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-depot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './depot.html',
  styleUrls: ['./depot.css']
})
export class DepotComponent {
  @Input() depot: any = { sender: '', receiver: '', montant: '', type_transaction: 'depot' };
  @Output() depotSubmit = new EventEmitter<void>();
}