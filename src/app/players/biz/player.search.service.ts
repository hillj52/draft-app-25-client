import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PlayerSearchService {
  private _searchTerm: string = '';

  constructor() {}

  public setSearchTerm(searchTerm: string) {
    this._searchTerm = searchTerm;
  }

  public getSearchTerm() {
    return this._searchTerm;
  }
}
