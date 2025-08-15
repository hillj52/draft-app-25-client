import { Pipe, PipeTransform } from "@angular/core";
import { Player } from "../../models/player";

@Pipe({
  name: 'availablePlayers',
  standalone: true,
  pure: false,
})
export class AvailablePlayersPipe implements PipeTransform {
  transform(value: Player[]): Player[] {
    return value.filter(({ drafted }) => !drafted);
  }
}