import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reversep'
})
export class ReversepPipe implements PipeTransform {

  transform(name:string):string {
    return name.split('').reverse().join('');
  }

}
