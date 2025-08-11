import { Component, Input } from '@angular/core';
import { Team } from '../../models/team';
import { CardDirective } from '../../UI/card.directive';
import { CommonModule } from '@angular/common';
import { TeamPlayerCardComponent } from './team.player.card.component';
import { Player } from '../../models/player';

@Component({
  selector: 'team-card',
  templateUrl: './team.card.component.html',
  styleUrls: ['./team.card.component.css'],
  standalone: true,
  imports: [CardDirective, TeamPlayerCardComponent],
})
export class TeamCardComponent {
  @Input({ required: true }) team!: Team;

  constructor() {}

  public featureTeam(): void {
    console.log('Feature Team!');
  }

  public getBenchPlayer(index: number): Player | undefined {
    if (index < 0 || index >= this.team.bench.length) {
      return;
    }
    return this.team.bench[index];
  }
}
