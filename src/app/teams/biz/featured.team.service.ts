import { computed, Injectable, signal } from "@angular/core";
import { TeamsService } from "./teams.service";
import { Team } from "../../models/team";

@Injectable({
  providedIn: 'root',
})
export class FeaturedTeamService {
  private _featuredTeam = signal<Team | null>(null);

  public readonly featuredTeam = computed(() => this._featuredTeam());

  constructor(private _teamsService: TeamsService) {}

  public setFeaturedTeam(team?: Team): void {
    if (!team) {
      this._featuredTeam.set(null);
      return;
    }
    this._featuredTeam.set(team);
  }
}