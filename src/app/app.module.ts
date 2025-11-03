import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataBindcompComponent } from './data-bindcomp/data-bindcomp.component';
import { FormsModule } from '@angular/forms';
import { PipCompComponent } from './pip-comp/pip-comp.component';
import { PowerPipe } from './power.pipe';
import { GenPipePipe } from './gen-pipe.pipe';
import { ReversepPipe } from './reversep.pipe';
import { LengthpPipe } from './lengthp.pipe';
import { StudentComponent } from './student/student.component';
import { ProductComponent } from './product/product.component';
import { CustomerComponent } from './customer/customer.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { StudentdetailsComponent } from './studentdetails/studentdetails.component';
import { StudentregiComponent } from './studentregi/studentregi.component';

@NgModule({
  declarations: [
    AppComponent,
    DataBindcompComponent,
    PipCompComponent,
    PowerPipe,
    GenPipePipe,
    ReversepPipe,
    LengthpPipe,
    StudentComponent,
    ProductComponent,
    CustomerComponent,
    PagenotfoundComponent,
    StudentdetailsComponent,
    StudentregiComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
