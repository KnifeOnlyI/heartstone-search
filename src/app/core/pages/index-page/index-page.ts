import {Component} from '@angular/core';
import {FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {HeartstoneBattlegroundsUrlBuilder} from '../../../shared/utils/url/heartstone-battlegrounds-url-builder';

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
    tiers: new FormArray([
      new FormControl<boolean>(false, {nonNullable: true}),
      new FormControl<boolean>(false, {nonNullable: true}),
      new FormControl<boolean>(false, {nonNullable: true}),
      new FormControl<boolean>(false, {nonNullable: true}),
      new FormControl<boolean>(false, {nonNullable: true}),
      new FormControl<boolean>(false, {nonNullable: true}),
      new FormControl<boolean>(false, {nonNullable: true}),
    ]),
    sortColumn: new FormControl<string>('tier', {nonNullable: true}),
    sortDirection: new FormControl<string>('asc', {nonNullable: true})
  });

  onSubmit() {
    const urlBuilder = new HeartstoneBattlegroundsUrlBuilder()
      .bgCardType(this.form.controls.bgCardType.value)
      .bgGameMode(this.form.controls.bgGameMode.value)
      .textFilter(this.form.controls.textFilter.value)
      .sort(this.form.controls.sortColumn.value, this.form.controls.sortDirection.value);

    if (this.form.controls.bgCardType.value === 'minion') {
      urlBuilder.minionType(this.form.controls.minionType.value)
    }

    const bgCardType = this.form.controls.bgCardType.value;

    if ([null, 'minion', 'spell'].includes(bgCardType))  {
      urlBuilder.tier(this.#buildTierArray())
    }

    window.open(urlBuilder.build());
  }

  #buildTierArray(): Array<number> {
    const tiers = new Array<number>();

    let i = 1;

    for (let tierFormControl of this.form.controls.tiers.controls) {
      const isChecked = tierFormControl.value;

      if (isChecked) {
        tiers.push(i);
      }

      i++;
    }

    return tiers;
  }
}
