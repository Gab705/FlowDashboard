import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Input() activeSection: string = 'stats';
  @Input() adminInfo: any = { name: 'Administrateur' };
  @Output() sectionChange = new EventEmitter<string>();
  @Output() logout = new EventEmitter<void>();

  menuItems = [
    { id: 'stats', label: 'Statistiques', icon: 'stats' },
    { id: 'addAgent', label: 'Ajouter Agent', icon: 'user-plus' },
    { id: 'depot', label: 'Dépôt', icon: 'depot' },
    { id: 'retrait', label: 'Retrait', icon: 'retrait' },
    { id: 'transactions', label: 'Transactions', icon: 'transactions' },
    { id: 'users', label: 'Utilisateurs', icon: 'users' },
    { id: 'alertes', label: 'Alertes', icon: 'alert' }
  ];

  setSection(section: string): void {
    this.sectionChange.emit(section);
  }

  onLogout(): void {
    this.logout.emit();
  }
}