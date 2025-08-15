import { computed, Injectable } from "@angular/core";
import { PlayersService } from "./players.service";

@Injectable({
  providedIn: 'root',
})
export class AvailablePlayersValueService {
  readonly valueRemaining = computed(() => this._playersService.availablePlayers().reduce((acc, { value }) => acc + value, 0));

  constructor(private _playersService: PlayersService) {}
}