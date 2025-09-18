export class HeartstoneBattlegroundsUrlBuilder {
  readonly #urlSearchParams = new URLSearchParams();

  bgCardType(bgCardType: string | null): HeartstoneBattlegroundsUrlBuilder {
    if (bgCardType) {
      this.#urlSearchParams.set('bgCardType', bgCardType);
    }

    return this;
  }

  minionType(minionType: string | null): HeartstoneBattlegroundsUrlBuilder {
    if (minionType) {
      this.#urlSearchParams.set('minionType', minionType);
    }

    return this;
  }

  bgGameMode(bgGameMode: string | null): HeartstoneBattlegroundsUrlBuilder {
    if (bgGameMode) {
      this.#urlSearchParams.set('bgGameMode', bgGameMode);
    }

    return this;
  }

  textFilter(textFilter: string | null): HeartstoneBattlegroundsUrlBuilder {
    if (textFilter) {
      this.#urlSearchParams.set('textFilter', textFilter);
    }

    return this;
  }

  sort(sortColumn: string | null, sortDirection: string | null): HeartstoneBattlegroundsUrlBuilder {
    if ((sortColumn !== 'tier') || sortDirection !== 'asc') {
      this.#urlSearchParams.set('sort', `${sortColumn}:${sortDirection}`);
    }

    return this;
  }

  tier(tiers: Array<number>): HeartstoneBattlegroundsUrlBuilder {
    if (tiers.length) {
      this.#urlSearchParams.set('tier', tiers.join(','));
    }

    return this;
  }

  build(): string {
    const urlSearchParamsString = this.#urlSearchParams.size
      ? `?${this.#urlSearchParams.toString()}`
      : '';

    return `https://hearthstone.blizzard.com/fr-fr/battlegrounds${urlSearchParamsString}`;
  }
}
