import { Component, OnInit } from '@angular/core';
import { TeamsService } from '../biz/teams.service';
import { Team } from '../../models/team';
import { TeamCardComponent } from './team.card.component';
import { ValueBasedDraftService } from '../../draft/biz/value.based.draft.service';

@Component({
  selector: 'teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.css'],
  standalone: true,
  imports: [TeamCardComponent],
})
export class TeamsComponent implements OnInit {
  constructor(
    private _teamsService: TeamsService,
    private _vbd: ValueBasedDraftService
  ) {}

  ngOnInit(): void {
    this._teamsService.initialize();
  }

  getTeams(): Team[] {
    return this._teamsService.teams();
  }

  getTest() {
    return this._vbd.replacementPlayerPoints();
  }
}
