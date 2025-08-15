import { Component, OnInit } from '@angular/core';
import { TeamsService } from '../biz/teams.service';
import { Team } from '../../models/team';
import { TeamCardComponent } from './team.card.component';
import { TeamsMoneyService } from '../biz/teams.money.service';
import { AvailablePlayersValueService } from '../../players/biz/available.players.value.service';
import { InflationService } from '../../draft/biz/inflation.service';
import { FeaturedTeamService } from '../biz/featured.team.service';
import { TeamDetailsComponent } from './team.details.component';

@Component({
  selector: 'teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.css'],
  standalone: true,
  imports: [TeamCardComponent, TeamDetailsComponent],
})
export class TeamsComponent implements OnInit {
  constructor(
    private _teamsService: TeamsService,
    private _teamsMoneyService: TeamsMoneyService,
    private _availablePlayersValueService: AvailablePlayersValueService,
    private _inflationService: InflationService,
    private _featuredTeamService: FeaturedTeamService,
  ) {}

  ngOnInit(): void {
    this._teamsService.initialize();
  }

  getTeams(): Team[] {
    return this._teamsService.teams();
  }

  getMoneyRemaining(): number {
    return this._teamsMoneyService.remainingMoney();
  }

  getValueRemaining(): number {
    return this._availablePlayersValueService.valueRemaining();
  }

  getInflation(): string {
    return this._inflationService.inflation().toFixed(4);
  }

  getFeaturedTeam(): boolean {
    return !!this._featuredTeamService.featuredTeam();
  }
}
