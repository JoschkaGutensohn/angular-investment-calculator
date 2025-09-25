import { Component, computed, inject, input } from '@angular/core';
import { Result } from './investment-results.model';
import { CurrencyPipe } from '@angular/common';
import { InvestmentService } from './investment-results.service';

@Component({
  selector: 'app-investment-results',
  imports: [CurrencyPipe],
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.css',
})
export class InvestmentResults {
  private investmentService = inject(InvestmentService);

  results = computed(() => this.investmentService.resultData());
}
