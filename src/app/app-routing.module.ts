import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentComponent } from './student/student.component';
import { ProductComponent } from './product/product.component';
import { CustomerComponent } from './customer/customer.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { StudentdetailsComponent } from './studentdetails/studentdetails.component';
import { StudentregiComponent } from './studentregi/studentregi.component';

const routes: Routes = [
  //1.server-side routing -palced at first
  {
    path:'',redirectTo:'customer',pathMatch:'full'
  }
,
  {
    //path:'student' ,component:StudentComponent
    //child routing
    path:'student',children:[
      {
        path:'',component:StudentComponent
      },
      {
           path:"stud_detail",component:StudentdetailsComponent
      },
      {
        path:"stud_regi",component:StudentregiComponent
      }
    ]
  },
  {
    path:'product' ,component:ProductComponent
  },
  {
    path:'customer' ,component:CustomerComponent
  }
,
//wildcard routing-page not found-palced at endt
  {
    path:"**",component:PagenotfoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
