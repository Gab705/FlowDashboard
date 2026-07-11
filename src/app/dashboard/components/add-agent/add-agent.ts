import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-agent',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-agent.html',
  styleUrls: ['./add-agent.css']
})
export class AddAgentComponent {
  agentData = {
    name: '',
    email: '',
    phone: '',
    password: ''
  };

  agents = [
    { name: 'Jean Kouadio', email: 'jean@email.com', phone: '+225 01 23 45 67', status: 'Actif' },
    { name: 'Marie Bamba', email: 'marie@email.com', phone: '+225 07 89 12 34', status: 'Actif' },
    { name: 'Koffi N\'Guessan', email: 'koffi@email.com', phone: '+225 05 67 89 01', status: 'Inactif' }
  ];

  onSubmit(): void {
    console.log('Agent ajouté', this.agentData);
    this.agentData = { name: '', email: '', phone: '', password: '' };
  }
}