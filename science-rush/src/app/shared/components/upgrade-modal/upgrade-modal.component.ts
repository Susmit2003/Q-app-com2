import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { PremiumPromoCardComponent, PremiumPlan } from '../premium-promo-card/premium-promo-card.component';
import { PlansService } from '@core/services/plans.service';
import { Observable} from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upgrade-modal',
  templateUrl: './upgrade-modal.component.html',
  styleUrls: ['./upgrade-modal.component.scss'],
  standalone: true,
  imports: [PremiumPromoCardComponent, CommonModule]
})
export class UpgradeModalComponent implements OnInit {
  @Output() close = new EventEmitter<void>();

  plans$!: Observable<PremiumPlan[]>

  constructor(private service: PlansService){}

  ngOnInit(): void {
      this.plans$ = this.service.getSubscriptionPlans()
      this.plans$.subscribe(data => console.log(data))
  }


  handleSelect(plan: PremiumPlan) {
    console.log('Selected');
    // Integration with Payment Gateway goes here
  }
}