import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true, 
  imports: [IonicModule, CommonModule, FormsModule] 
})
export class LoginPage{
  usuario: string = '';
  senha: string = '';

  constructor(private router: Router) {}

  login(){
    if(this.usuario === 'fe' && this.senha === '1'){
      this.router.navigate(['/menu']);
    } else {
      alert('usuario ou senha incorretos. fe / 1 para acessar');
    }
  }
}

