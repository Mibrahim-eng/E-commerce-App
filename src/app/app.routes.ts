import { RenderMode } from '@angular/ssr';
import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { WelcomeComponent } from './features/welcome/welcome.component';
import { BlankLayoutComponent } from './core/layouts/blank-layout/blank-layout.component';
import { authGurdGuard } from './core/guards/auth-gurd-guard';
import { isloggedGurdGuard } from './core/guards/islogged-gurd-guard';
import { NotfoundComponent } from './features/notfound/notfound.component';

export const routes: Routes = [

    {path:"",component:AuthLayoutComponent,canActivate:[isloggedGurdGuard],children:[
        {path:'',component:WelcomeComponent , title:"Commerce App"},
        {path:"login",loadComponent:()=>import('./core/auth/login/login.component').then((c)=>c.LoginComponent),title:"login page"},
        {path:"register",loadComponent:()=>import('./core/auth/register/register.component').then((c)=>c.RegisterComponent),title:"register page"},
        {path:"forget",loadComponent:()=>import('./core/auth/forgetpassword/forgetpassword.component').then((c)=>c.ForgetpasswordComponent),title:"forgetPassword page"}
    ]},
    {path:"",component: BlankLayoutComponent,canActivate:[authGurdGuard],children:[
        {path:"home",loadComponent:()=>import('./features/home/home.component').then((c)=>c.HomeComponent),title:"home page"},
        {path:"cart",loadComponent:()=>import('./features/cart/cart.component').then((c)=>c.CartComponent),title:"cart page"},
        {path:"products",loadComponent:()=>import('./features/products/products.component').then((c)=>c.ProductsComponent),title:"products page"},
        {path:"brands",loadComponent:()=>import('./features/brands/brands.component').then((c)=>c.BrandsComponent),title:"brands page"},
        {path:"categories",loadComponent:()=>import('./features/categories/categories.component').then((c)=>c.CategoriesComponent),title:"categories page"},
        {path:"detailes/:id/:slug",loadComponent:()=>import('./features/detailes/detailes.component').then((c)=>c.DetailesComponent),data: { renderMode: RenderMode.Server }, title: 'details'},
        {path:"checkout/:id",loadComponent:()=>import('./features/checkout/checkout.component').then((c)=>c.CheckoutComponent),data: { renderMode: RenderMode.Server },title:"checkout page"}
    ]},
    {path:"**",component:NotfoundComponent,title:"notfound page"}

];
