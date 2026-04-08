import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true, // OBRIGATÓRIO para o seu AppRoutingModule funcionar
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CadastroPage {
  constructor() {}
}
