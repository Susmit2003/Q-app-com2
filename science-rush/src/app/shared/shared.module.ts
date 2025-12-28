import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PremiumPromoCardComponent } from './components/premium-promo-card/premium-promo-card.component';
import { UpgradeModalComponent } from './components/upgrade-modal/upgrade-modal.component';


@NgModule({

  imports: [
    CommonModule,
    PremiumPromoCardComponent,
    UpgradeModalComponent
  ],
  exports: [
    PremiumPromoCardComponent,
    UpgradeModalComponent
  ]
})
export class SharedModule { }
