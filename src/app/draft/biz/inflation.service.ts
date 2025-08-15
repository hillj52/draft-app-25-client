import { computed, Injectable } from "@angular/core";
import { AvailablePlayersValueService } from "../../players/biz/available.players.value.service";
import { TeamsMoneyService } from "../../teams/biz/teams.money.service";

@Injectable({
  providedIn: 'root',
})
export class InflationService {
  readonly inflation = computed(() => this._teamsMoneyService.remainingMoney() / this._availablePlayersValueService.valueRemaining())

  constructor(
    private _availablePlayersValueService: AvailablePlayersValueService,
    private _teamsMoneyService: TeamsMoneyService,
  ) {}
}
