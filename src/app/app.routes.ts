import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { AboutUs } from './module/about-us/about-us';
import { Home } from './module/home/home';
import { StudyOffice } from './module/study-office/study-office';
import { Portfolio } from './module/portfolio/portfolio';
import { Packages } from './module/packages/packages';
import { OfficeInterior } from './module/office-interior/office-interior';
import { ModularKitchen } from './module/modular-kitchen/modular-kitchen';
import { LuxaryVilla } from './module/luxary-villa/luxary-villa';
import { LivingRoom } from './module/living-room/living-room';
import { KidsRoom } from './module/kids-room/kids-room';
import { IslandKitchen } from './module/island-kitchen/island-kitchen';
import { Inspiration } from './module/inspiration/inspiration';
import { DiningRoom } from './module/dining-room/dining-room';
import { Contact } from './module/contact/contact';
import { Bedroom } from './module/bedroom/bedroom';
import { Apartment } from './module/apartment/apartment';
import { ServiceRenders } from './module/service-renders/service-renders';
import { ServiceTurnkeySolutions } from './module/service-turnkey-solutions/service-turnkey-solutions';
import { ServiceDesignStyling } from './module/service-design-styling/service-design-styling';
import { ServiceVirtualConsultation } from './module/service-virtual-consultation/service-virtual-consultation';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'about-us',
        component: AboutUs,
      },
      {
        path: 'home',
        component: Home,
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
      {
        path: 'service-3d-renders',
        component: ServiceRenders,
      },
      {
        path: 'service-turnkey-solutions',
        component: ServiceTurnkeySolutions,
      },
      {
        path: 'service-design-styling',
        component: ServiceDesignStyling,
      },
      {
        path: 'service-virtual-consultation',
        component: ServiceVirtualConsultation,
      },
      {
        path: 'admin',
        loadChildren: () => import('./module/admin/admin-module').then((m) => m.AdminModule),
      },
      {
        path: '',
        redirectTo: 'admin',
        pathMatch: 'full',
      },
    ],
  },
];
