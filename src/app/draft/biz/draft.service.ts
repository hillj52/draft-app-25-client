import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { PlayersService } from "../../players/biz/players.service";
import { TeamsService } from "../../teams/biz/teams.service";
import { RosterPosition } from "../../models/roster.position";
import { Player } from "../../models/player";
import { Team } from "../../models/team";

@Injectable({
  providedIn: 'root',
})
export class DraftService {
  constructor(
    private _httpClient: HttpClient,
    private _playersService: PlayersService,
    private _teamsService: TeamsService,
  ) {}

  public draftPlayer(teamId: number, playerId: number, position: RosterPosition, price: number) {
    this._httpClient
      .post<{ player: Player, team: Team }>('http://localhost:3000/draft', { teamId: this.toNumber(teamId), playerId, price, position: position.toUpperCase() })
      .subscribe((response) => {
        console.log(response);
        this._playersService.updatePlayer(response.player);
        this._teamsService.updateTeam(response.team);
      });
  }

  public undraftPlayer(teamId: number, playerId: number, position: RosterPosition, price: number) {
    this._httpClient
      .post<boolean>('http://localhost:3000/draft/undraft', { teamId, playerId })
      .subscribe((response) => {
        console.log(response);
        if (response) {
          this._teamsService.removePlayerFromTeam(teamId, position, price, playerId);
          this._playersService.undraftPlayer(playerId);
        }
      });
  }

  private toNumber(input: string | number): number {
    if (typeof input == 'string') {
      return +input;
    }
    return input;
  }
}