import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Team } from '../../models/team';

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
}
