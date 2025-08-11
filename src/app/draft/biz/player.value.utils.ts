import { Position } from '../../models/position';
import { IReplacementPlayerPoints } from '../model/i.replacement.player.points';

export class PlayerValueUtils {
  public static getReplacementPointsForPosition(
    position: Position,
    replacementPoints: IReplacementPlayerPoints
  ): number {
    switch (position) {
      case Position.QB:
        return replacementPoints.QB;
      case Position.RB:
        return replacementPoints.RB;
      case Position.WR:
        return replacementPoints.WR;
      case Position.TE:
        return replacementPoints.TE;
      case Position.K:
        return 0;
      case Position.DST:
        return 0;
    }
    return 0;
  }
}
