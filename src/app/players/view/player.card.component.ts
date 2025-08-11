import { Component, Input } from '@angular/core';
import { Player } from '../../models/player';
import { CardDirective } from '../../UI/card.directive';
import { CommonModule } from '@angular/common';
import { Position } from '../../models/position';
import { PlayerValueService } from '../../draft/biz/player.value.service';

@Component({
  selector: 'player-card',
  templateUrl: './player.card.component.html',
  styleUrls: ['./player.card.component.css'],
  standalone: true,
  imports: [CardDirective, CommonModule],
})
export class PlayerCardComponent {
  @Input({ required: true }) player!: Player;

  constructor(private _playerValueService: PlayerValueService) {}

  public getPointsAboveReplacement() {
    return this._playerValueService.getPointsAboveReplacementForPlayer(
      this.player.id
    );
  }

  public featurePlayer(): void {
    console.log('Feature Player!');
  }
}
