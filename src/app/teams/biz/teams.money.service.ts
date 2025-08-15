import { computed, Injectable } from "@angular/core";
import { TeamsService } from "./teams.service";

@Injectable({
  providedIn: 'root',
})
export class TeamsMoneyService {
  public readonly remainingMoney = computed(() => {
    return this._teamsService.teams().reduce((acc, { money }) => money + acc, 0);
  });

  constructor(private _teamsService: TeamsService) {}
}