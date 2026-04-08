import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ReceberPage {
  cliente: string = '';
  valor: number | null = null;
  dataVencimento: string = new Date().toISOString();
  dataPagamento: string = new Date().toISOString();
  listapagar: any[] = [];

  constructor(private router: Router) {}

  salvar() {
    if (this.cliente && this.valor) {
      this.listapagar.unshift({
        cliente: this.cliente,
        valor: this.valor,
        dataVencimento: this.dataVencimento,
        dataPagamento: this.dataPagamento
      });

      this.cliente = '';
      this.valor = null;
      this.dataPagamento = new Date().toISOString(); 
      
    } else {
      alert('Preencha o cliente e o valor!');
    }
  }
  excluir(index: number) {
    this.listapagar.splice(index, 1);
  }
  voltar() {
    this.router.navigate(['/menu']);
  }
}

