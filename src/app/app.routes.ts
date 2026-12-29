import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Products } from './products/products';


export const routes: Routes = [
    {path:'home', component:Home},
    {path:'about',component:About},
    {path:'products',component:Products}
]


