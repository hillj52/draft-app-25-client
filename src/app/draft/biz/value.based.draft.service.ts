import { computed, effect, Injectable, signal } from '@angular/core';
import { TeamsService } from '../../teams/biz/teams.service';
import { Team } from '../../models/team';
import { IAvailableRosterSpots } from '../model/i.available.roster.spots';
import { Player } from '../../models/player';
import { Position } from '../../models/position';
import { PlayersService } from '../../players/biz/players.service';
import { IReplacementPlayerPoints } from '../model/i.replacement.player.points';

@Injectable({
  providedIn: 'root',
})
export class ValueBasedDraftService {
  public readonly availableRosterSpots = computed(() =>
    this._getRosterSpotsAvailable(this._teamsService.teams())
  );

  public readonly replacementPlayerPoints = computed(() => {
    const rosterSpots = this._getRosterSpotsAvailable(
      this._teamsService.teams()
    );
    return this._getReplacementPlayerPoints(
      this._playersService.players(),
      rosterSpots
    );
  });

  constructor(
    private _teamsService: TeamsService,
    private _playersService: PlayersService
  ) {}

  private _getRosterSpotsAvailable(teams: Team[]): IAvailableRosterSpots {
    console.log('Computing roster spots available!');
    return teams
      .map((team) => this._getRosterSpotsAvailableForTeam(team))
      .reduce(
        (prev, curr) => ({
          QB: prev.QB + curr.QB,
          OP: prev.OP + curr.OP,
          RB: prev.RB + curr.RB,
          WR: prev.WR + curr.WR,
          Flex: prev.Flex + curr.Flex,
          TE: prev.TE + curr.TE,
          K: prev.K + curr.K,
          DST: prev.DST + curr.DST,
          Bench: prev.Bench + curr.Bench,
        }),
        { QB: 0, OP: 0, RB: 0, WR: 0, Flex: 0, TE: 0, K: 0, DST: 0, Bench: 0 }
      );
  }

  private _getRosterSpotsAvailableForTeam(team: Team): IAvailableRosterSpots {
    const QB = team.qb ? 0 : 1;
    const OP = team.op ? 0 : 1;
    const RB = !team.rb1 ? 2 : team.rb2 ? 0 : 1;
    const WR = !team.wr1 ? 2 : team.rb2 ? 0 : 1;
    const Flex = team.flex ? 0 : 1;
    const TE = team.te ? 0 : 1;
    const DST = team.dst ? 0 : 1;
    const K = team.k ? 0 : 1;
    const Bench = 6 - team.bench.length;
    return { QB, OP, RB, WR, Flex, TE, DST, K, Bench };
  }

  private _getReplacementPlayerPoints(
    players: Player[],
    rosterSpots: IAvailableRosterSpots
  ): IReplacementPlayerPoints {
    const replacementPlayerPoints = {
      QB: 0,
      RB: 0,
      WR: 0,
      TE: 0,
    };
    const sortedAvailablePlayers = players
      .filter(({ drafted }) => !drafted)
      .filter(
        ({ position }) => !(position == Position.K || position == Position.DST)
      )
      .sort((p1, p2) => p2.projPoints - p1.projPoints);
    sortedAvailablePlayers.forEach(({ position, projPoints }) => {
      switch (position) {
        case Position.QB:
          if (rosterSpots.QB > 0) {
            rosterSpots.QB -= 1;
          } else if (rosterSpots.OP > 0) {
            rosterSpots.OP -= 1;
          } else if (rosterSpots.Bench > 0) {
            rosterSpots.Bench -= 1;
          } else if (projPoints > replacementPlayerPoints.QB) {
            replacementPlayerPoints.QB = projPoints;
          }
          break;
        case Position.RB:
          if (rosterSpots.RB > 0) {
            rosterSpots.RB -= 1;
          } else if (rosterSpots.OP > 0) {
            rosterSpots.OP -= 1;
          } else if (rosterSpots.Flex > 0) {
            rosterSpots.Flex -= 1;
          } else if (rosterSpots.Bench > 0) {
            rosterSpots.Bench -= 1;
          } else if (projPoints > replacementPlayerPoints.RB) {
            replacementPlayerPoints.RB = projPoints;
          }
          break;
        case Position.WR:
          if (rosterSpots.WR > 0) {
            rosterSpots.WR -= 1;
          } else if (rosterSpots.OP > 0) {
            rosterSpots.OP -= 1;
          } else if (rosterSpots.Flex > 0) {
            rosterSpots.Flex -= 1;
          } else if (rosterSpots.Bench > 0) {
            rosterSpots.Bench -= 1;
          } else if (projPoints > replacementPlayerPoints.WR) {
            replacementPlayerPoints.WR = projPoints;
          }
          break;
        case Position.TE:
          if (rosterSpots.TE > 0) {
            rosterSpots.TE -= 1;
          } else if (rosterSpots.OP > 0) {
            rosterSpots.OP -= 1;
          } else if (rosterSpots.Flex > 0) {
            rosterSpots.Flex -= 1;
          } else if (rosterSpots.Bench > 0) {
            rosterSpots.Bench -= 1;
          } else if (projPoints > replacementPlayerPoints.TE) {
            replacementPlayerPoints.TE = projPoints;
          }
          break;
        default:
          break;
      }
    });
    return replacementPlayerPoints;
  }
}
