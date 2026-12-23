import { CommonModule } from '@angular/common';
import { Component  } from '@angular/core';
import { FormsModule  } from '@angular/forms';

@Component({
  selector: 'app-databinding',
  imports: [FormsModule, CommonModule],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css',
})
export class Databinding {

  userName=''
  password=''


  isShow=true;


  fruits=['apple','mango','bannana']
}
