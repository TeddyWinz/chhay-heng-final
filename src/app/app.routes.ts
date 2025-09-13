import { Routes } from '@angular/router';


import { About } from './allPages/about/about';
import { Contact } from './allPages/contact/contact';
import { Homepage } from './allPages/homepage/homepage';
import { CardAdded } from './allPages/card-added/card-added';



export const routes: Routes = [
    {
        path: '',
        component: Homepage
    },
    {
        path:'cart',
        component:CardAdded
    },
    {
        path:'about',
        component:About
    },
  
    {
        path:'contact',
        component:Contact
    }
];
