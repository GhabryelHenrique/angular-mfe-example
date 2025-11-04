import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FallbackComponent } from './fallback.component';

const routes: Routes = [
  {
    path: '',
    component: FallbackComponent
  }
];

@NgModule({
  declarations: [FallbackComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class FallbackModule { }
