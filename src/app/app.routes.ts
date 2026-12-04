import { Routes } from '@angular/router';
import { TodayComponent } from '../features/pages/today/today.component';
import { MyScheduleComponent } from '../features/pages/my-schedule/my-schedule.component';
import { WeekComponent } from '../features/pages/week/week.component';
import { TasksComponent } from '../features/tasks/list/tasks.component';
import { Component } from '@angular/core';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [

 {
  path:'auth',
  loadChildren : () => import('../features/auth/auth.routes').then(m => m.AUTH_ROUTES)
 },
  {path:'',
   component:MainLayoutComponent,
   canActivate: [authGuard],
   children: [
    { path: '', redirectTo: 'today', pathMatch: 'full' },
  { path: 'today', component: TodayComponent, data: { title: 'Hoy' } },
  { path: 'week', component: WeekComponent, data: { title: 'Mi semana' } },
  { path: 'tasks', component: TasksComponent, data: { title: 'Mis tareas' } },
  { path: 'my-schedule', component: MyScheduleComponent, data: { title: 'Mi horario' } },

   ]

  },
  
  
  { path: '**', redirectTo: 'today' }
];
