import { Component, OnDestroy , signal} from '@angular/core';

@Component({
  selector: 'app-lifecyle',
  imports: [],
  templateUrl: './lifecyle.html',
  styleUrl: './lifecyle.css',
})
export class Lifecyle implements OnDestroy {

  isshow=signal(true);



  ngOnDestroy(): void {
      console.log("destroyed")

      setTimeout(() => {
        this.isshow.set(false)
      }, 1000);
  }
  
  
}
