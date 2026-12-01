import {Component, OnInit} from '@angular/core';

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


  }

  aMayusculas = ()=>{
    let titulo=document.getElementById("titulo")!
    titulo.innerHTML = titulo.innerHTML.toUpperCase()
  }
}
