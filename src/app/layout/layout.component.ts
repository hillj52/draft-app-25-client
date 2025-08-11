import { Component } from '@angular/core';
import { AvailablePlayersComponent } from '../players/view/available.players.component';
import { TeamsComponent } from '../teams/view/teams.component';

@Component({
  selector: 'layout',
  standalone: true,
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
  imports: [AvailablePlayersComponent, TeamsComponent],
})
export class LayoutComponent {}
