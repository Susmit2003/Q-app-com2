import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { ReportService, RootCause } from '../../services/report.service';

@Component({
  selector: 'app-root-cause-analysis',
  templateUrl: './root-cause-analysis.component.html',
  styleUrls: ['./root-cause-analysis.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false // ❌ CRITICAL
})
export class RootCauseAnalysisComponent implements OnInit {
  rca$!: Observable<RootCause | null>;
  constructor(private service: ReportService) {}
  ngOnInit() { this.rca$ = this.service.getRootCause(); }
}