import { Routes } from '@angular/router';

// Pages
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Invitation } from './pages/invitation/invitation';
import { Photos } from './pages/photos/photos';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'about', component: About },
    { path: 'invitation', component: Invitation },
    { path: 'photos', component: Photos },
    { path: '**', redirectTo: '' },
];
