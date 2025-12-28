import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { ReportService, BoardTrend } from '../../services/report.service';

@Component({
  selector: 'app-board-probability-trend',
  templateUrl: './board-probability-trend.component.html',
  styleUrls: ['./board-probability-trend.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false // ❌ CRITICAL
})
export class BoardProbabilityTrendComponent implements OnInit {
  trendData$!: Observable<BoardTrend[]>;
  constructor(private service: ReportService) {}
  ngOnInit() { this.trendData$ = this.service.getBoardTrend(); }
}