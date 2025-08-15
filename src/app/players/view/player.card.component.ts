import { Component, Input } from '@angular/core';
import { Player } from '../../models/player';
import { CommonModule } from '@angular/common';
import { InflationService } from '../../draft/biz/inflation.service';
import { FeaturedPlayerService } from '../biz/featured.player.service';

@Component({
  selector: 'player-card',
  templateUrl: './player.card.component.html',
  styleUrls: ['./player.card.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class PlayerCardComponent {
  @Input({ required: true }) player!: Player;

  constructor(
    private _inflationService: InflationService,
    private _featuredPlayerService: FeaturedPlayerService,
  ) {}

  public featurePlayer(): void {
    this._featuredPlayerService.setFeaturedPlayer(this.player);
  }

  public getMaxBid(): string {
    return (this._inflationService.inflation() * this.player.value).toFixed(2);
  }
}
