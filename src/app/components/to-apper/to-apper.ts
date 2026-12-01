import {Component, OnInit} from '@angular/core';
import { yellowSubmarine } from '../../../funciones/yellowText';
@Component({
  imports: [],
  selector: 'app-to-apper',
  styleUrl: './to-apper.css',
  templateUrl: './to-apper.html',
})
export class ToApper implements OnInit{
  constructor() {

  }
  ngOnInit(): void {
    this.aMayusculas();
    let textoUrl = "El link de esta web es: "+document.URL
    document.getElementById("MiUrl")!.textContent =textoUrl
    yellowSubmarine("yellow-text")
  }
  aMayusculas = ()=>{
    let titulo=document.getElementById("titulo")!
    titulo.innerHTML = titulo.innerHTML.toUpperCase()
  }

}
