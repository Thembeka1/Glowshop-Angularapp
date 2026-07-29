import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductsComponent } from './pages/products/products';
import { CartComponent } from './pages/cart/cart';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { CheckoutComponent } from './pages/checkout/checkout';



export const routes: Routes = [

  {path: '',component: Home},

  {path: 'products',component: ProductsComponent},

{ path: 'cart', component: CartComponent },

{ path: 'checkout', component: CheckoutComponent },

  {path: 'login',component: LoginComponent},
  
  {path: 'register',component: RegisterComponent},

  { path: 'about', component: About },

  {path: 'contact', component: Contact}

];




