import { computed, Injectable, signal } from "@angular/core";
import { Player } from "../../models/player";

@Injectable({
  providedIn: 'root',
})
export class FeaturedPlayerService {
  private _featuredPlayer = signal<Player | null>(null);

  public readonly featuredPlayer = computed(() => this._featuredPlayer());

  constructor() {}

  public setFeaturedPlayer(player?: Player): void {
    if (!player) {
      this._featuredPlayer.set(null);
      return;
    }
    this._featuredPlayer.set(player);
  }
}
