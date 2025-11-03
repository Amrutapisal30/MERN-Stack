import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lengthp'
})
export class LengthpPipe implements PipeTransform {

  transform(name:string): string {
         return "" +name.length;
  }

}
