import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class MenuPage {
  constructor(private router: Router) {}

  irParaCadastro() {
    this.router.navigate(['/cadastro']);
  }

  irParaReceber() {
    this.router.navigate(['/receber']);
  }

  irParaPagar() {
    this.router.navigate(['/pagar']);
  }

  voltar() {
    this.router.navigate(['/login']);
  }
}

