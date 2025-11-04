import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'products',
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './ProductsModule'
      })
      .then(m => m.ProductsModule)
      .catch(err => {
        console.error('Error loading Products MFE:', err);
        return import('./fallback/fallback.module').then(m => m.FallbackModule);
      })
  },
  {
    path: 'orders',
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4202/remoteEntry.js',
        exposedModule: './OrdersModule'
      })
      .then(m => m.OrdersModule)
      .catch(err => {
        console.error('Error loading Orders MFE:', err);
        return import('./fallback/fallback.module').then(m => m.FallbackModule);
      })
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
