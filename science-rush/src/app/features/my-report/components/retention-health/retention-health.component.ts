import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { ReportService, RetentionHealth } from '../../services/report.service';

@Component({
  selector: 'app-retention-health',
  templateUrl: './retention-health.component.html',
  styleUrls: ['./retention-health.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false 
})
export class RetentionHealthComponent implements OnInit {
  health$!: Observable<RetentionHealth | null>;
  constructor(private service: ReportService) {}
  ngOnInit() { this.health$ = this.service.getRetentionHealth(); }
  getGradient(pct: number): string {
    const color = pct > 70 ? '#2ecc71' : (pct > 40 ? '#f1c40f' : '#e74c3c');
    return `conic-gradient(${color} ${pct}%, #ecf0f1 0)`;
  }
}