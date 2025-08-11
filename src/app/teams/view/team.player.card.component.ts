import { Component, Input } from '@angular/core';
import { Player } from '../../models/player';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'team-player-card',
  templateUrl: './team.player.card.component.html',
  styleUrls: ['./team.player.card.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class TeamPlayerCardComponent {
  @Input() player?: Player;
  @Input() position: string = 'Undefined';

  constructor() {}

  getPriceString(): string {
    if (!this.player) {
      return '';
    }
    return `$${this.player.value} - $${this.player.price}`;
  }
}
