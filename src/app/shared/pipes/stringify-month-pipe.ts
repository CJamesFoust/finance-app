import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stringifyMonth',
  standalone: true,
})
export class StringifyMonthPipe implements PipeTransform {
  private readonly months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || value < 0 || value > 11) {
      return 'Select Month';
    }
    
    return this.months[value];
  }
}