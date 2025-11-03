import { Component } from '@angular/core';

@Component({
  selector: 'app-data-bindcomp',
  templateUrl: './data-bindcomp.component.html',
  styleUrls: ['./data-bindcomp.component.css']
})
export class DataBindcompComponent {
str="welcome to JBK"
imgPath="assets/image1.jpg"
txt="Hello students"
//res:any
result:any
txt1:any
txt2:any
/*fun()
{
  this.str="Welcome to Angular"
  console.log("Click event called")
}*/
fun(val:any)
{
  this.str=val
  console.log("Click event called")
}
/*add(a:any,b:any)
{
  this.res=parseInt(a)+parseInt(b)
  console.log(this.res)
//console.log(parseInt(a)+parseInt(b))
}
out()
{
  this.res=" "
}*/

add(a:any,b:any)
{
  this.result=parseInt(a)+parseInt(b);
}
sub(a:any,b:any)
{
  this.result=parseInt(a)-parseInt(b);
}
mul(a:any,b:any)
{
  this.result=parseInt(a)*parseInt(b);
}
div(a:any,b:any)
{
  this.result=parseInt(a)/parseInt(b);
}
out()
{
  this.result="";
}

}