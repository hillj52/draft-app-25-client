import { effect, Injectable } from '@angular/core';
import { PlayersService } from '../../players/biz/players.service';
import { ValueBasedDraftService } from './value.based.draft.service';
import { PlayerValueUtils } from './player.value.utils';

@Injectable({
  providedIn: 'root',
})
export class PlayerValueService {
  private _pointsAboveReplacement: Map<number, number> = new Map(); // Player.id -> PAR

  // TODO: Not working quite right!

  constructor(
    private _playersService: PlayersService,
    private _valueBasedDraftService: ValueBasedDraftService
  ) {
    effect(() => {
      const players = this._playersService.players();
      const replacementPoints =
        this._valueBasedDraftService.replacementPlayerPoints();
      players.forEach(({ id, projPoints, position }) => {
        this._pointsAboveReplacement.set(
          id,
          Math.max(
            0,
            projPoints -
              PlayerValueUtils.getReplacementPointsForPosition(
                position,
                replacementPoints
              )
          )
        );
      });
    });
  }

  public getPointsAboveReplacementForPlayer(playerId: number): number {
    return this._pointsAboveReplacement.get(playerId) || 0;
  }
}
