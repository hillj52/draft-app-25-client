import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Team } from '../../models/team';
import { RosterPosition } from '../../models/roster.position';

@Injectable({ providedIn: 'root' })
export class TeamsService {
  private _teams = signal<Team[]>([]);

  public readonly teams = computed(() => this._teams());

  constructor(private _http: HttpClient) {}

  public initialize(): void {
    this._http.get<Team[]>('http://localhost:3000/teams').subscribe((teams) => {
      console.log(teams);
      this._teams.set(teams);
    });
  }

  public updateTeam(teamToUpdate: Team) {
    this._teams.set(this._teams().map((team) => team.id != teamToUpdate.id ? team : teamToUpdate));
  }

  public removePlayerFromTeam(teamId: number, position: RosterPosition, price: number, playerId: number) {
    if (position != RosterPosition.BENCH) {
      this._teams.set(this._teams().map((team) => team.id != teamId ? team : { ...team, money: team.money + price, [position]: undefined }))
      return;
    }
    this._teams.set(this._teams().map((team) => team.id != teamId ? team : { ...team, money: team.money + price, bench: team.bench.filter(({ id }) => id != playerId)}))
  }
}
