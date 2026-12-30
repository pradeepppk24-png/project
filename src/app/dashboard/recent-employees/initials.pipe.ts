import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initials',
  pure: true,
})
export class InitialsPipe implements PipeTransform {
  transform(firstName: string, lastName: string): string {
    return firstName.charAt(0) + lastName.charAt(0);
  }
}
