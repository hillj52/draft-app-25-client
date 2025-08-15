import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Player } from '../../models/player';
import { Position } from '../../models/position';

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
  readonly availablePlayers = computed(() => this._players().filter(({ drafted }) => !drafted));

  constructor(private _http: HttpClient) {}

  public initialize(): void {
    this._http
      .get<Player[]>('http://localhost:3000/players')
      .subscribe((players) => {
        console.log(players);
        this._players.set(players);
      });
  }

  public updatePlayer(playerToUpdate: Player): void {
    this._players.set(this._players().map((player) => player.id != playerToUpdate.id ? player : playerToUpdate));
  }

  public undraftPlayer(playerId: number): void {
    this._players.set(this._players().map((player) => player.id != playerId ? player : { ...player, drafted: false, price: undefined }))
  }
}
