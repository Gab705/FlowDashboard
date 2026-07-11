import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { DashboardService } from '../dashboard-service';
import { Adminconnecte } from '../adminconnecte';

import { SidebarComponent } from './components/sidebar/sidebar';
import { TopBarComponent } from './components/top-bar/top-bar';
import { StatsComponent } from './components/stats/stats';
import { AddAgentComponent } from './components/add-agent/add-agent';
import { DepotComponent } from './components/depot/depot';
import { RetraitComponent } from './components/retrait/retrait';
import { TransactionsComponent } from './components/transactions/transactions';
import { UsersComponent } from './components/users/users';
import { AlertesComponent } from './components/alertes/alertes';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SidebarComponent,
    TopBarComponent,
    StatsComponent,
    AddAgentComponent,
    DepotComponent,
    RetraitComponent,
    TransactionsComponent,
    UsersComponent,
    AlertesComponent
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  activeSection: string = 'stats';
  users: any[] = [];
  isLoadingUsers: boolean = false;
  userTransactions: any[] = [];
  selectedUser: any = null;
  showUserTransactions: boolean = false;
  isLoadingUserTx: boolean = false;
  transactions: any[] = [];

  retrait = {
    sender: '',
    receiver: '',
    montant: '',
    type_transaction: 'retrait'
  };

  depot = {
    sender: '',
    receiver: '',
    montant: '',
    type_transaction: 'depot'
  };

  stats = {
    total_depot: 0,
    total_retrait: 0,
    total_tranfert: 0,
    total_commission: 0,
    nbr_transaction: 0,
    nbr_utulisateur: 0,
    nbr_admin: 0,
    nbr_agent: 0,
    nbr_alerte: 0
  };

  adminInfo = {
    name: ''
  };

  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private router: Router,
    private dashboardService: DashboardService,
    private adminconnecte: Adminconnecte
  ) {}

  ngOnInit(): void {
    console.log('Dashboard chargé');
    this.loadStats();
    this.loadAdminInfo();
    this.loadTransactions();
    this.loadUsers();
  }

  loadAdminInfo(): void {
    this.errorMessage = '';

    this.adminconnecte.getAdmin().subscribe({
      next: (response) => {
        console.log('Réponse complète:', response);
        const data = response.data;
        this.adminInfo = {
          name: data.name
        };
        console.log('Admin info après traitement:', this.adminInfo);
      },
      error: (error) => {
        console.error('Erreur: ', error);
        if (error.status === 401) {
          this.errorMessage = 'Non authentifié. Veuillez vous reconnecter.';
          setTimeout(() => {
            this.logout();
          }, 2000);
        } else {
          this.errorMessage = error.error?.message || 'Erreur de chargement des info admin';
        }
      }
    });
  }

  loadStats(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.dashboardService.getStats().subscribe({
      next: (response) => {
        console.log('Réponse complète:', response);
        const data = response.data;

        const cleanNumber = (value: string | number): number => {
          if (typeof value === 'number') return value;
          return parseFloat(value.replace('FCFA', '').replace(/\s/g, '')) || 0;
        };

        this.stats = {
          total_depot: cleanNumber(data.total_depot),
          total_retrait: cleanNumber(data.totalt_retrait),
          total_tranfert: cleanNumber(data.total_tranfert),
          total_commission: cleanNumber(data.total_commission),
          nbr_transaction: data.nbr_transaction || 0,
          nbr_utulisateur: data.nbr_utulisateur || 0,
          nbr_admin: data.nbr_admin || 0,
          nbr_agent: data.nbr_agent || 0,
          nbr_alerte: data.nbr_alerte || 0
        };

        console.log('Stats après traitement:', this.stats);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur: ', error);
        if (error.status === 401) {
          this.errorMessage = 'Non authentifié. Veuillez vous reconnecter.';
          setTimeout(() => {
            this.logout();
          }, 2000);
        } else {
          this.errorMessage = error.error?.message || 'Erreur de chargement des statistiques';
        }
        this.isLoading = false;
      }
    });
  }

  getSectionTitle(): string {
    const titles: { [key: string]: string } = {
      stats: 'Tableau de bord',
      addAgent: 'Gestion des agents',
      depot: 'Opération de dépôt',
      retrait: 'Opération de retrait',
      transactions: 'Historique des transactions',
      users: 'Liste des utilisateurs',
      alertes: 'Liste des Alertes'
    };
    return titles[this.activeSection] || 'Dashboard';
  }

  logout() {
    localStorage.removeItem('admin-auth');
    this.router.navigate(['/']);
  }

  makeDepot() {
    this.dashboardService.makeTransaction(this.depot).subscribe({
      next: (res) => {
        console.log(res);
        alert(res.message);
        this.depot = {
          sender: '',
          receiver: '',
          montant: '',
          type_transaction: 'depot'
        };
        this.loadStats();
      },
      error: (err) => {
        console.log(err);
        alert(err.error.message || "Erreur transaction");
      }
    });
  }

  loadTransactions() {
    this.dashboardService.getTransactions().subscribe({
      next: (res) => {
        console.log("Transactions:", res);
        this.transactions = res.data;
      },
      error: (err) => {
        console.log("Erreur chargement transactions", err);
        if (err.status === 401) {
          this.errorMessage = "Non authentifié";
          this.logout();
        }
      }
    });
  }

  makeRetrait() {
    this.dashboardService.makeTransaction(this.retrait).subscribe({
      next: (res) => {
        console.log(res);
        alert(res.message);
        this.retrait = {
          sender: '',
          receiver: '',
          montant: '',
          type_transaction: 'retrait'
        };
        this.loadStats();
      },
      error: (err) => {
        console.log(err);
        alert(err.error.message || "Erreur retrait");
      }
    });
  }

  loadUsers() {
    this.isLoadingUsers = true;
    this.errorMessage = '';

    this.dashboardService.getUsers().subscribe({
      next: (res) => {
        console.log("Liste des utilisateurs:", res);
        this.users = res.data;
        this.isLoadingUsers = false;
      },
      error: (err) => {
        console.error("Erreur chargement utilisateurs:", err);
        if (err.status === 401) {
          this.errorMessage = "Non authentifié";
          this.logout();
        } else {
          this.errorMessage = err.error?.message || "Erreur lors du chargement des utilisateurs";
        }
        this.isLoadingUsers = false;
      }
    });
  }

  loadUserTransactions(user: any) {
    this.selectedUser = user;
    this.showUserTransactions = true;
    this.isLoadingUserTx = true;
    this.userTransactions = [];
    this.errorMessage = '';

    console.log(`Chargement des transactions pour: ${user.pseudo} (hashid: ${user.id})`);

    this.dashboardService.getTransactionsByUser(user.id).subscribe({
      next: (res) => {
        console.log(`Transactions de ${user.pseudo}:`, res);
        this.userTransactions = res.data;
        this.isLoadingUserTx = false;
      },
      error: (err) => {
        console.error(`Erreur chargement transactions de ${user.pseudo}:`, err);
        if (err.status === 401) {
          this.errorMessage = "Non authentifié";
          this.logout();
        } else {
          this.errorMessage = err.error?.message || "Erreur lors du chargement des transactions";
        }
        this.isLoadingUserTx = false;
      }
    });
  }

  closeUserTransactions() {
    this.showUserTransactions = false;
    this.userTransactions = [];
    this.selectedUser = null;
    this.errorMessage = '';
  }

  formatSolde(solde: any): string {
    if (solde === undefined || solde === null) return '0 FCFA';
    const number = typeof solde === 'string' ? parseFloat(solde) : solde;
    return number.toLocaleString('fr-FR') + ' FCFA';
  }
}