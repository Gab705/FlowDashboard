import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alertes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alertes.html',
  styleUrls: ['./alertes.css']
})
export class AlertesComponent {
  alertes = [
    {
      type: 'critical',
      title: 'Tentative de connexion suspecte',
      time: '5 min',
      description: 'Plusieurs tentatives échouées depuis 192.168.1.45',
      badge: 'Critique'
    },
    {
      type: 'warning',
      title: 'Transaction importante',
      time: '15 min',
      description: 'Dépôt de 2 500 000 FCFA par Jean Kouadio',
      badge: 'Important'
    },
    {
      type: 'info',
      title: 'Nouvel agent inscrit',
      time: '1h',
      description: 'Marie Bamba a rejoint la plateforme',
      badge: 'Information'
    },
    {
      type: 'warning',
      title: 'Retrait supérieur au seuil',
      time: '2h',
      description: 'Retrait de 1 500 000 FCFA par Koffi Yao',
      badge: 'Important'
    },
    {
      type: 'critical',
      title: 'Erreur API',
      time: '3h',
      description: 'Le service de paiement a rencontré une erreur',
      badge: 'Critique'
    }
  ];

  alerteStats = [
    { label: 'Non lues', value: 8, icon: 'red' },
    { label: 'Critiques', value: 3, icon: 'orange' },
    { label: 'Informations', value: 12, icon: 'blue' }
  ];
}