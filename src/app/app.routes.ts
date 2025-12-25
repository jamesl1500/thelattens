import { Routes } from '@angular/router';

// Pages
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Invitation } from './pages/invitation/invitation';
import { Photos } from './pages/photos/photos';
import { Blog } from './pages/blog/blog';
import { BlogPost } from './pages/blog-post/blog-post';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'about', component: About },
    { path: 'invitation', component: Invitation },
    { path: 'photos', component: Photos },
    { path: 'blog', component: Blog },
    { path: 'blog/:id', component: BlogPost },
    { path: '**', redirectTo: '' },
];
