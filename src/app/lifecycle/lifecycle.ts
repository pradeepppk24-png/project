import { AfterContentInit, Component, ContentChild, ElementRef, OnInit } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css',
})
export class Lifecycle implements OnInit, AfterContentInit{
  name='pradeep'


  ngOnInit(): void {
    setTimeout(() => {
    this.name='kumar'
  }, 3000);
  }

  @ContentChild('hell')
  hell!:ElementRef;


  ngAfterContentInit(): void {
    console.log(this.hell.nativeElement)
  }

}

  
  

