import { Component, OnInit } from '@angular/core';
import { PlayerListComponent } from './player.list.component';
import { PlayersService } from '../biz/players.service';
import { Player } from '../../models/player';
import { Position } from '../../models/position';
import { PlayerSearchBarComponent } from './player.search.bar.component';

@Component({
  selector: 'available-players',
  templateUrl: './available.players.component.html',
  styleUrls: ['./available.players.component.css'],
  standalone: true,
  imports: [PlayerListComponent, PlayerSearchBarComponent],
})
export class AvailablePlayersComponent implements OnInit {
  constructor(private _playersService: PlayersService) {}

  ngOnInit(): void {
    this._playersService.initialize();
  }

  public getAvailablePlayers(): Player[] {
    return this._playersService.players();
  }

  public getPositions(): Position[] {
    return Object.values(Position);
  }

  public getPlayersForPosition(position: Position): Player[] {
    return this._playersService.playersByPosition().get(position) || [];
  }
}
