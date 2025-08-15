import { Component, effect } from "@angular/core";
import { ModalComponent } from "../../UI/modal/modal.component";
import { FeaturedTeamService } from "../biz/featured.team.service";
import { Team } from "../../models/team";
import { TeamValueUtil } from "../biz/team.value.util";
import { RosterPosition } from "../../models/roster.position";
import { Player } from "../../models/player";
import { DraftService } from "../../draft/biz/draft.service";

@Component({
  selector: 'team-details',
  templateUrl: './team.details.component.html',
  styleUrls: ['./team.details.component.css'],
  standalone: true,
  imports: [ModalComponent],
})
export class TeamDetailsComponent {
  private _team: Team | null = null;

  constructor(
    private _featuredTeamService: FeaturedTeamService,
    private _draftService: DraftService,
  ) {
    effect(() => {
      this._team = this._featuredTeamService.featuredTeam();
    });
  }

  public getModalTitle(): string {
    if (!this._team) {
      return '';
    }
    return `${this._team.name} - ${this._team.owner} : Value: ${this.getValue()} - Budget: ${this._team.money}`;
  }

  public close(): void {
    this._featuredTeamService.setFeaturedTeam();
  }

  public getValue() {
    return TeamValueUtil.getTeamValue(this._team);
  }

  public deleteDraftRecord(playerId: number, position: RosterPosition, price: number) {
    if (playerId <= 0) {
      return;
    }
    if (!this._team) {
      return;
    }
    this._draftService.undraftPlayer(this._team.id, playerId, position, price);
    this._featuredTeamService.setFeaturedTeam();
  }

  public getTableData() {
    if (!this._team) {
      return [];
    }
    return [
      this._getRowForPlayer(RosterPosition.QB, this._team.qb),
      this._getRowForPlayer(RosterPosition.RB1, this._team.rb1),
      this._getRowForPlayer(RosterPosition.RB2, this._team.rb2),
      this._getRowForPlayer(RosterPosition.WR1, this._team.wr1),
      this._getRowForPlayer(RosterPosition.WR2, this._team.wr2),
      this._getRowForPlayer(RosterPosition.FLEX, this._team.flex),
      this._getRowForPlayer(RosterPosition.OP, this._team.op),
      this._getRowForPlayer(RosterPosition.K, this._team.k),
      this._getRowForPlayer(RosterPosition.DST, this._team.dst),
      ...this._team.bench.map((player) => this._getRowForPlayer(RosterPosition.BENCH, player)),
    ];
  }

  private _getRowForPlayer(position: RosterPosition, player?: Player) {
    if (!player) {
      return { id: 0, position, name: '', team: '', value: '', price: 0, action: false };
    }
    return {
      id: player.id,
      position,
      name: player.name,
      team: `${player.team} - ${player.byeWeek}`,
      value: player.value,
      price: player.price ? player.price : 1,
      action: true,
    };
  }
}