import { Component, Input } from '@angular/core';
import { Player } from '../../models/player';
import { Position } from '../../models/position';
import { PlayerCardComponent } from './player.card.component';
import { PlayerSearchPipe } from '../biz/player.search.pipe';
import { AvailablePlayersPipe } from '../biz/available.players.pipe';

@Component({
  selector: 'player-list',
  templateUrl: './player.list.component.html',
  styleUrls: ['./player.list.component.css'],
  standalone: true,
  imports: [PlayerCardComponent, PlayerSearchPipe, AvailablePlayersPipe],
})
export class PlayerListComponent {
  @Input() players: Player[] = [];
  @Input() position: Position = Position.QB;

  constructor() {}

  public getPlayers(): Player[] {
    return this.players.sort((p1, p2) => p2.projPoints - p1.projPoints);
  }
}
