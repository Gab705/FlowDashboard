import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent {
  @Input() users: any[] = [];
  @Input() isLoading: boolean = false;
  @Input() errorMessage: string = '';
  @Input() showUserTransactions: boolean = false;
  @Input() selectedUser: any = null;
  @Input() userTransactions: any[] = [];
  @Input() isLoadingUserTx: boolean = false;

  @Output() loadUserTransactions = new EventEmitter<any>();
  @Output() closeUserTransactions = new EventEmitter<void>();

  formatSolde(solde: any): string {
    if (solde === undefined || solde === null) return '0 FCFA';
    const number = typeof solde === 'string' ? parseFloat(solde) : solde;
    return number.toLocaleString('fr-FR') + ' FCFA';
  }
}