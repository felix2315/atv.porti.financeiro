import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PagarPage {
  fornecedor: string = '';
  valor: number | null = null;
  dataVencimento: string = new Date().toISOString();
  dataPagamento:string = new Date().toISOString();
  listapagar: any[] = [];

  constructor(private router: Router) {}

  salvar() {
    if (this.fornecedor && this.valor) {
      this.listapagar.unshift({
        fornecedor: this.fornecedor,
        valor: this.valor,
        dataVencimento: this.dataVencimento,
        dataPagamento: this.dataPagamento
      });
      this.fornecedor = '';
      this.valor = null;
      this.dataPagamento = '';
    } else {
      alert('Preencha o fornecedor e o valor!');
    }
  }
  excluir(index: number) {
    this.listapagar.splice(index, 1);
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}




