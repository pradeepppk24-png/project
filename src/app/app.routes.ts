import { Routes } from '@angular/router';


import { About } from './about/about';


export const routes: Routes = [
    {path : 'home', 
        loadComponent: ()=>
        import ('./home/home')
        .then(m => m.Home)},
    {path : 'products',
        loadComponent : ()=>
        import('./products/products')
        .then(m=> m.Products)},
    {path : 'about' , component : About}
    
];


