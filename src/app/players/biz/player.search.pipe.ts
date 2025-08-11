import { Pipe, PipeTransform } from '@angular/core';
import { PlayerSearchService } from './player.search.service';
import { Player } from '../../models/player';

@Pipe({
  name: 'playerSearch',
  standalone: true,
  pure: false,
})
export class PlayerSearchPipe implements PipeTransform {
  constructor(private _playerSearchService: PlayerSearchService) {}

  transform(value: Player[]): Player[] {
    const searchTerm = this._playerSearchService.getSearchTerm();
    if (searchTerm.length < 3) {
      return value;
    }
    return value.filter(({ name }) =>
      name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
