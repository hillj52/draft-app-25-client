import { Component, Input } from '@angular/core';
import { Team } from '../../models/team';
import { TeamPlayerCardComponent } from './team.player.card.component';
import { Player } from '../../models/player';
import { FeaturedTeamService } from '../biz/featured.team.service';
import { TeamValueUtil } from '../biz/team.value.util';

@Component({
  selector: 'team-card',
  templateUrl: './team.card.component.html',
  styleUrls: ['./team.card.component.css'],
  standalone: true,
  imports: [TeamPlayerCardComponent],
})
export class TeamCardComponent {
  @Input({ required: true }) team!: Team;

  constructor(private _featuredTeamService: FeaturedTeamService) {}

  public featureTeam(): void {
    this._featuredTeamService.setFeaturedTeam(this.team);
  }

  public getBenchPlayer(index: number): Player | undefined {
    if (index < 0 || index >= this.team.bench.length) {
      return;
    }
    return this.team.bench[index];
  }

  public getTeamValue(): number {
    return TeamValueUtil.getTeamValue(this.team);
  }
}
