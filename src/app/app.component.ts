import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Firstproject';
  num:number=10
  num1=23
  num2=34.56
  bool=true
  msg="Welcome to app component"
  msg1:string="Hello students"
  txt:any="Good afternoon"

  courses=["java","angular","Mern stack","mean stack"]
  student={
    name:"Rohit",
    age:23,
    city:"pune",
    marks:80
  }


}
