import { Component, effect, Input, NgModule } from "@angular/core";
import { Player } from "../../models/player";
import { ModalComponent } from "../../UI/modal/modal.component";
import { FeaturedPlayerService } from "../biz/featured.player.service";
import { CommonModule } from "@angular/common";
import { InflationService } from "../../draft/biz/inflation.service";
import { TeamsService } from "../../teams/biz/teams.service";
import { Team } from "../../models/team";
import { RosterPosition } from "../../models/roster.position";
import { Position } from "../../models/position";
import { FormControl, FormGroup, FormsModule, NgModel, ReactiveFormsModule, Validators } from "@angular/forms";
import { DraftService } from "../../draft/biz/draft.service";

@Component({
  selector: 'player-details',
  templateUrl: './player.details.component.html',
  styleUrls: ['./player.details.component.css'],
  standalone: true,
  imports: [ModalComponent, CommonModule, FormsModule],
})
export class PlayerDetailsComponent {
  private player: Player | null = null;
  private teams: Team[] = [];

  public cost: number = 0;
  public position: RosterPosition | '--' = '--';
  public teamId: number = 0;

  public draftForm = new FormGroup({
    cost: new FormControl(0),
    team: new FormControl(0),
    position: new FormControl('--'),
  });
  
  constructor(
    private _featuredPlayerService: FeaturedPlayerService,
    private _inflationService: InflationService,
    private _teamsService: TeamsService,
    private _draftService: DraftService,
  ) {
    effect(() => {
      this.player = this._featuredPlayerService.featuredPlayer();
      this.cost = this.player?.value || 0;
      this.teams = this._teamsService.teams();
    });
  }

  getModalTitle(): string {
    return `${this.player?.name} - ${this.player?.position} - ${this.getTeam()}`;
  }

  getTeam(): string {
    return `${this.player?.team} - Bye: ${this.player?.byeWeek}`
  }

  getDrafted(): string {
    return this.player?.drafted ? 'Drafted' : 'Available';
  }

  getPrice() {
    return `${this.player?.drafted ? 'Cost' : 'Max Bid'} ${this.player?.drafted ? this.player?.price : (this.player?.value! * this._inflationService.inflation()).toFixed(2)}`;
  }

  close(): void {
    this._featuredPlayerService.setFeaturedPlayer();
  }

  async submit(): Promise<void> {
    if (!this.player) {
      return;
    }
    if (this.cost <= 0) {
      return;
    }
    if (this.position == '--') {
      return;
    }
    if (this.teamId == 0) {
      return;
    }
    console.log(`Drafting: ${this.player?.name} to ${this.teamId} - ${this.position} for ${this.cost}`);
    this._draftService.draftPlayer(this.teamId, this.player.id, this.position, this.cost);
    this._featuredPlayerService.setFeaturedPlayer();
  }

  public getTeamDropdownValues() {
    return this.teams.map(({ name, owner, id }) => ({
      id, displayText: `${name} - ${owner}`
    }));
  }

  public getTeamPositionDropdownValues() {
    if (!this.player) {
      console.log('No Player');
      return [];
    }
    if (this.teamId == 0) {
      return [];
    }
    const team = this.teams.find((team) => team.id == this.teamId);
    if (!team) {
      throw new Error('Team not found, should not get here');
    }

    const positions = this._filterAvailableStarterPositions(team, this.player.position)
      .map((position) => ({ id: position, displayText: position.toUpperCase() }));

    if (!team.bench || team.bench.length < 6) {
      positions.push({ id: RosterPosition.BENCH, displayText: RosterPosition.BENCH.toUpperCase() });
    }

    return positions;
  }

  private _filterAvailableStarterPositions(team: Team, position: Position) {
    switch (position) {
      case Position.QB:
        return [RosterPosition.QB, RosterPosition.OP].filter((rp) => !team[rp]);
      case Position.RB:
        return [
          RosterPosition.RB1,
          RosterPosition.RB2,
          RosterPosition.OP,
          RosterPosition.FLEX,
        ].filter((rp) => !team[rp]);
      case Position.WR:
        return [
          RosterPosition.WR1,
          RosterPosition.WR2,
          RosterPosition.OP,
          RosterPosition.FLEX,
        ].filter((rp) => !team[rp]);
      case Position.TE:
        return [
          RosterPosition.TE,
          RosterPosition.OP,
          RosterPosition.FLEX,
        ].filter((rp) => !team[rp]);
      case Position.K:
        return [RosterPosition.K].filter((rp) => !team[rp]);
      case Position.DST:
        return [RosterPosition.DST].filter((rp) => !team[rp]);
      default:
        return [];
    }
  }

  private _areBenchPositionsAvailable = (team: Team) => {
    if (!team.bench || team.bench.length < 6) {
      return true;
    }
    return false;
  };
}