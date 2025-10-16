import { Routes } from '@angular/router';

// import your components
import { LoginComponent } from './pages/login/login.component';
import { RegisterUnderwriterComponent } from './pages/register-underwriter/register-underwriter.component';
import { RegisterVehicleComponent } from './pages/register-vehicle/register-vehicle.component';
import { RenewPolicyComponent } from './pages/renew-policy/renew-policy.component';
import { ViewPoliciesComponent } from './pages/view-policies/view-policies.component';
import { UpdatePolicyTypeComponent } from './pages/update-policy-type/update-policy-type.component';
// Later you will import more pages like RegisterVehicleComponent, ViewPolicyComponent, etc.
import { UpdateAdminComponent } from './pages/admin/update-admin/update-admin.component';
import { DeleteUnderwriterComponent } from './pages/admin/delete-underwriter/delete-underwriter.component';
import  {ManageUnderwritersComponent} from './pages/admin/manage-underwriters/manage-underwriters.component';
import { ViewUnderwritersComponent } from './pages/admin/view-underwriters/view-underwriters.component';
import { UnderwriterDashboardComponent } from './pages/dashboard/underwriter-dashboard.component';
import { HomeComponent } from './pages/home/home.component';
import { HeaderComponent } from './shared/header/header.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },

  { path: 'login', component: LoginComponent },
  { path: 'register-underwriter', component: RegisterUnderwriterComponent },

  { path: 'dashboard', component: UnderwriterDashboardComponent },
  { path: 'register-vehicle', loadComponent: () => import('./pages/register-vehicle/register-vehicle.component').then(m => m.RegisterVehicleComponent) },
  { path: 'renew-policy', loadComponent: () => import('./pages/renew-policy/renew-policy.component').then(m => m.RenewPolicyComponent) },
  { path: 'update-policy-type', loadComponent: () => import('./pages/update-policy-type/update-policy-type.component').then(m => m.UpdatePolicyTypeComponent) },
  { path: 'view-policies', loadComponent: () => import('./pages/view-policies/view-policies.component').then(m => m.ViewPoliciesComponent) },
  // placeholders for future user stories
  {path: 'admin/manage-underwriters',component: ManageUnderwritersComponent},
  { path: 'register-vehicle', component: RegisterVehicleComponent },
  { path: 'view-policies', component: ViewPoliciesComponent },
  { path: 'renew-policy', component: RenewPolicyComponent },
  { path: 'update-policy-type', component: UpdatePolicyTypeComponent },
  { path: 'admin/view-underwriters', component: ViewUnderwritersComponent },
  

{ path: 'delete-underwriter', component: DeleteUnderwriterComponent },
  

{ path: 'update-admin', component: UpdateAdminComponent },
  // { path: 'underwriters', component: UnderwriterListComponent },

  { path: '', redirectTo: 'home', pathMatch: 'full' },   // default route
  { path: '**', redirectTo: 'home' }                    // wildcard for 404
];
