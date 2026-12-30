import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Studentcomponent } from './studentcomponent/studentcomponent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, Studentcomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "hellow world";
  name: string = "hi hellow";
  imgUrl="https://picsum.photos/200/300";
  imgAlt="random image";

  
  getName(){

    
  return 'hello';
}


//event binding
clicking="pradeep"

clickMe(){
  if(this.clicking==="pradeep"){
    this.clicking="kumar";
}
else{
  this.clicking="pradeep";
}

}
}
