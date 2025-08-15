import { Component, OnInit } from '@angular/core';
import { PlayerListComponent } from './player.list.component';
import { PlayersService } from '../biz/players.service';
import { Player } from '../../models/player';
import { Position } from '../../models/position';
import { PlayerSearchBarComponent } from './player.search.bar.component';
import { ModalComponent } from '../../UI/modal/modal.component';
import { FeaturedPlayerService } from '../biz/featured.player.service';
import { PlayerDetailsComponent } from './player.details.component';

@Component({
  selector: 'available-players',
  templateUrl: './available.players.component.html',
  styleUrls: ['./available.players.component.css'],
  standalone: true,
  imports: [PlayerListComponent, PlayerSearchBarComponent, PlayerDetailsComponent],
})
export class AvailablePlayersComponent implements OnInit {
  constructor(
    private _playersService: PlayersService,
    private _featuredPlayerService: FeaturedPlayerService,
  ) {}

  ngOnInit(): void {
    this._playersService.initialize();
  }

  public getAvailablePlayers(): Player[] {
    return this._playersService.availablePlayers();
  }

  public getPositions(): Position[] {
    return Object.values(Position);
  }

  public getPlayersForPosition(position: Position): Player[] {
    return this._playersService.playersByPosition().get(position) || [];
  }

  public getFeaturedPlayer() {
    return this._featuredPlayerService.featuredPlayer();
  }
}
