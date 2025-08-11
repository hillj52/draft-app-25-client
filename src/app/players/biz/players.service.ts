import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Player } from '../../models/player';
import { Position } from '../../models/position';
import { ValueBasedDraftService } from '../../draft/biz/value.based.draft.service';

@Injectable({ providedIn: 'root' })
export class PlayersService {
  private _players = signal<Player[]>([]);

  readonly players = computed(() => this._players());
  readonly playersByPosition = computed<Map<Position, Player[]>>(() => {
    const playersByPosition: Map<Position, Player[]> = new Map();
    playersByPosition.set(Position.QB, []);
    playersByPosition.set(Position.RB, []);
    playersByPosition.set(Position.WR, []);
    playersByPosition.set(Position.TE, []);
    playersByPosition.set(Position.DST, []);
    playersByPosition.set(Position.K, []);
    this._players().forEach((player) => {
      playersByPosition.get(player.position)?.push(player);
    });
    return playersByPosition;
  });

  constructor(private _http: HttpClient) {}

  public initialize(): void {
    this._http
      .get<Player[]>('http://localhost:3000/players')
      .subscribe((players) => {
        this._players.set(players);
      });
  }
}
