import { Component } from '@angular/core';

@Component({
  selector: 'app-pip-comp',
  templateUrl: './pip-comp.component.html',
  styleUrls: ['./pip-comp.component.css']
})
export class PipCompComponent {
title='my-first-app';
todaydate=new Date();
jsonval={name:'Alex',age:'25',address:{a1:'Paris',a2:'France'}};
months=['jan','feb','mar','april','may','jun','july','aug','sept','oct','nov','dec']

/*create pipe -male ke age mr and female missn
Employee-
Mr John  
Miss Merry
*/
person=[
      {
    pid:23,
    name:"john",
    country:'india',
    age:34,

       gender:'male'
  },
  {
    id:123,
    name:"john",
    country:'us',
    age:56,
    gender:'male'
  },
  {
    id:78,
    name:"blake",
    gender:'male',
    country:'uk',
    age:67,
  },
  {
    id:34,
    name:"merry",
    gender:'female',
    country:'india',
    age:94,
  },
  {
    id:56,
    name:"jerry",
    gender:'female',
    country:'india',
    age:17,
  },
]
}
/*
Practical Task-
Create new component name as-'operationsComp'

1)Factorial of given number
2)power of given number(base,power)
3)to find square root of given number
4)to find max number(2 nos)
5)concatenate 2 textbox values using ngModel and apply uppercase pipe

Interview question
1)what are pipes in angular
2)how to implement two way data binding?
3)explain differenet types pipes in angular
4)what  is chaining and parametrised pipes?



*/