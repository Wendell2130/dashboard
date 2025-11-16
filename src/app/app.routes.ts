import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { InvestimentsComponent } from './dashboard/pages/investiments/investiments.component';
import { ProductsComponent } from './dashboard/pages/products/products.component';
import { RiscProfileComponent } from './dashboard/pages/risc-profile/risc-profile.component';
import { SimulatorComponent } from './dashboard/pages/simulator/simulator.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'investiments', component: InvestimentsComponent },
    { path: 'products', component: ProductsComponent },
    { path: "risc-profile", component: RiscProfileComponent },
    { path: "simulator", component: SimulatorComponent },
    { path: '**', redirectTo: 'login' }
];
