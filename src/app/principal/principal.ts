import { Component } from '@angular/core';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [],
  templateUrl: './principal.html',
  styleUrls: ['./principal.css'],
})
export class Principal {
  urlImagem = "assets/ilu1.jpg";
  titulo = "Imagem 1";
  

  alertando(){
    alert( this.urlImagem);
  }
  trocarImagemDepois(){
    
    if(this.urlImagem == "assets/ilu1.jpg"){
      this.urlImagem = "assets/ilu2.jpg";
      this.titulo = "Imagem 2";
    }else if(this.urlImagem == "assets/ilu2.jpg"){
      this.urlImagem = "assets/ilu3.jpg";
      this.titulo = "Imagem 3";
    }else if(this.urlImagem == "assets/ilu3.jpg"){
      this.urlImagem = "assets/ilu4.jpeg";
      this.titulo = "Imagem 4";
    }
    else if(this.urlImagem == "assets/ilu4.jpeg"){
      this.urlImagem = "assets/ilu5.jpg";
      this.titulo = "Imagem 5";
    
    }else if(this.urlImagem == "assets/ilu5.jpg"){
      this.urlImagem = "assets/ilu6.jpeg";
      this.titulo = "Imagem 6";
    }
    else{
      this.urlImagem = "assets/ilu1.jpg";
      this.titulo = "Imagem 1";
    }

    
  }

  trocarImagemAntes(){
    if(this.urlImagem == "assets/ilu1.jpg"){
      this.urlImagem = "assets/ilu6.jpeg";
      this.titulo = "Imagem 6";
    }else if(this.urlImagem == "assets/ilu6.jpeg"){
      this.urlImagem = "assets/ilu5.jpg";
      this.titulo = "Imagem 5";
    }else if(this.urlImagem == "assets/ilu5.jpg"){
      this.urlImagem = "assets/ilu4.jpeg";
      this.titulo = "Imagem 4";
    }
    else if(this.urlImagem == "assets/ilu4.jpeg"){
      this.urlImagem = "assets/ilu3.jpg";
      this.titulo = "Imagem 3";
    
    }else if(this.urlImagem == "assets/ilu3.jpg"){
      this.urlImagem = "assets/ilu2.jpg";
      this.titulo = "Imagem 2";
    }
    else{
      this.urlImagem = "assets/ilu1.jpg";
      this.titulo = "Imagem 1";
    }

 
  }

}
