import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadChildren: () => import('../tab1/tab1.module').then(m => m.Tab1PageModule)
      },
      {
        path: 'tab2',
        loadChildren: () => import('../tab2/tab2.module').then(m => m.Tab2PageModule)
      },
      {
        path: 'tab3',
        loadChildren: () => import('../tab3/tab3.module').then(m => m.Tab3PageModule)
      },
      {
        path: 'login',
        loadChildren: () => import('../login/login.module').then(m => m.LoginPageModule)
      },
      // Adding new path template
      //{
      //  path: 'new_path',
      //  loadChildren: () => import('../new_page/new_page.module').then(m => m.NewPageModule)
      //},
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      },
      {
        path: 'login',
        redirectTo: '/tabs/login',
        pathMatch: 'full'
      },
      //Adding new paths template
      {
        path: 'new_path',
        redirectTo: '/tabs/new_path',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  },
  {
    path: 'login',
    redirectTo: '/tabs/login',
    pathMatch: 'full'
  },
  //Adding new paths template
  {
    path: 'new_path',
    redirectTo: '/tabs/new_path',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
