import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlayerSearchService } from '../biz/player.search.service';

@Component({
  selector: 'player-search-bar',
  templateUrl: './player.search.bar.component.html',
  styleUrls: ['./player.search.bar.component.css'],
  standalone: true,
  imports: [FormsModule],
})
export class PlayerSearchBarComponent {
  public searchTerm: string = '';

  constructor(private _playerSearchService: PlayerSearchService) {}

  public onChangeHandler(searchTerm: string) {
    this._playerSearchService.setSearchTerm(searchTerm);
  }
}
