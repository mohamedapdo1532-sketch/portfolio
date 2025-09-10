
import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Skills } from './skills/skills';
import { Certifications } from './certifications/certifications';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'skills', component: Skills },
  { path: 'certifications', component: Certifications },

];


export class AppRoutingModule { }