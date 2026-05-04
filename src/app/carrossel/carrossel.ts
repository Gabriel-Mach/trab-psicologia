import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carrossel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrossel.html',
  styleUrls: ['./carrossel.css'],
})
export class Carrossel {
  nome = 'Carrossel';
  urlImagem = "assets/bola.jpeg";
  
  trocarImagem(){

    console.log("clicou", this.urlImagem);
    /*
    
    if(this.urlImagem == "assets/bola.jpeg"){
      this.urlImagem = "assets/vei.jpeg";

    }else if(this.urlImagem == "assets/vei.jpeg"){
      this.urlImagem = "assets/cabeca.jpeg";
    }else{
      this.urlImagem = "assets/bola.jpeg";
    }
    
    console.log("nova", this.urlImagem);
  
    */ 
  }

  alertando(){
    console.log("clicou", this.urlImagem);
  }
}
