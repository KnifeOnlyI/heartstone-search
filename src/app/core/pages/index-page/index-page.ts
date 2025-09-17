import {Component} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-index-page',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './index-page.html'
})
export class IndexPage {
  protected readonly form = new FormGroup({
    bgCardType: new FormControl<string | null>('minion', {validators: [Validators.required]}),
    minionType: new FormControl<string | null>(null, {validators: [Validators.required]}),
    bgGameMode: new FormControl<string | null>('solos', {validators: [Validators.required]}),
    textFilter: new FormControl<string>('', {nonNullable: true}),
    tiers: new FormGroup({
      tier1: new FormControl<boolean>(false, {nonNullable: true}),
      tier2: new FormControl<boolean>(false, {nonNullable: true}),
      tier3: new FormControl<boolean>(false, {nonNullable: true}),
      tier4: new FormControl<boolean>(false, {nonNullable: true}),
      tier5: new FormControl<boolean>(false, {nonNullable: true}),
      tier6: new FormControl<boolean>(false, {nonNullable: true}),
      tier7: new FormControl<boolean>(false, {nonNullable: true}),
    }),
    sortColumn: new FormControl<string | null>(null, {nonNullable: true}),
    sortDirection: new FormControl<string>('asc', {nonNullable: true})
  });

  onSubmit() {
    const urlSearchParams = new URLSearchParams();

    if (this.form.controls.bgCardType.value) {
      urlSearchParams.append('bgCardType', this.form.controls.bgCardType.value);
    }

    if (this.form.controls.minionType.value) {
      urlSearchParams.append('minionType', this.form.controls.minionType.value);
    }

    if (this.form.controls.bgGameMode.value) {
      urlSearchParams.append('bgGameMode', this.form.controls.bgGameMode.value);
    }

    if (this.form.controls.textFilter.value) {
      urlSearchParams.append('textFilter', this.form.controls.textFilter.value);
    }

    const sortColumn = this.form.controls.sortColumn.value;
    const sortDirection = this.form.controls.sortDirection.value;

    // Only add sort if it's not the default
    if (sortColumn !== 'tier' && sortDirection !== 'asc') {
      urlSearchParams.append('sort', `${sortColumn}:${sortDirection}`);
    }

    const tiers = new Array<number>();

    let i = 1;
    for (let controlsKey in this.form.controls.tiers.controls) {
      const isChecked = this.form.controls.tiers.get(controlsKey)!.value as boolean;

      if (isChecked) {
        tiers.push(i);
      }

      i++;
    }

    if (tiers.length) {
      urlSearchParams.append('tier', tiers.join(','));
    }

    window.open(`https://hearthstone.blizzard.com/fr-fr/battlegrounds?${urlSearchParams.toString()}`);
  }
}
