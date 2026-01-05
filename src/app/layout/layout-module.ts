import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Layout } from './layout';
import { Routing } from '../module/routing';
import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: Routing,
  },
];
@NgModule({
  declarations: [],
  imports: [CommonModule],
})
export class LayoutModule {}
