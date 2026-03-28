import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login'
  },
  {
    path: 'login',
    loadChildren: () => import('../app-access/app-access.module').then(m => m.AppAccessModule)
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];

@NgModule({
    imports: [
        RouterModule.forRoot(routes, {enableTracing: true, bindToComponentInputs: true})
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {}