import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true, 
  imports: [IonicModule, CommonModule, FormsModule] 
})
export class CadastroPage {
  tipo = '';
  nomeEspecifico = '';
  endereco = '';
  listaCadastros: any [] = [];
  constructor(private router: Router) {}

    voltar(){
      this.router.navigate(['/menu']);
    }

    limparNomesEspecificos(){
      this.nomeEspecifico = '';
    }
    
    salvar(){
      if(this.nomeEspecifico && this.endereco){
        this.listaCadastros.unshift({
          tipo:this.tipo,
          nome:this.nomeEspecifico,
          endereco:this.endereco
        });
        this.nomeEspecifico = '';
        this.endereco = '';
      }else{
        alert("Por favor, preencha o nome e endereço.");
      }  
      }
       excluir(index: number){
        this.listaCadastros.splice(index, 1);
       }
    }

