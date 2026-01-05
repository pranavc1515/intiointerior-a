import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';
import { Home } from './home/home';
import { Apartment } from './apartment/apartment';
import { Bedroom } from './bedroom/bedroom';
import { Contact } from './contact/contact';
import { DiningRoom } from './dining-room/dining-room';
import { Inspiration } from './inspiration/inspiration';
import { IslandKitchen } from './island-kitchen/island-kitchen';
import { KidsRoom } from './kids-room/kids-room';
import { LivingRoom } from './living-room/living-room';
import { LuxaryVilla } from './luxary-villa/luxary-villa';
import { ModularKitchen } from './modular-kitchen/modular-kitchen';
import { OfficeInterior } from './office-interior/office-interior';
import { Packages } from './packages/packages';
import { Portfolio } from './portfolio/portfolio';
import { StudyOffice } from './study-office/study-office';

const Routing: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin-module').then((m) => m.AdminModule),
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'about-us',
    component: AboutUs,
  },
  {
    path: 'apartment',
    component: Apartment,
  },
  {
    path: 'bedroom',
    component: Bedroom,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'dining-room',
    component: DiningRoom,
  },
  {
    path: 'inspiration',
    component: Inspiration,
  },
  {
    path: 'island-kitchen',
    component: IslandKitchen,
  },
  {
    path: 'kids-room',
    component: KidsRoom,
  },
  {
    path: 'living-room',
    component: LivingRoom,
  },
  {
    path: 'luxary-villa',
    component: LuxaryVilla,
  },
  {
    path: 'modular-kitchen',
    component: ModularKitchen,
  },
  {
    path: 'office-interior',
    component: OfficeInterior,
  },
  {
    path: 'packages',
    component: Packages,
  },
  {
    path: 'portfolio',
    component: Portfolio,
  },
  {
    path: 'study-office',
    component: StudyOffice,
  },
];

export { Routing };
