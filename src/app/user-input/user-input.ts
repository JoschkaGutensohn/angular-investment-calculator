import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../investment-results/investment-results.service';
import { Result } from '../investment-results/investment-results.model';

@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInput {
  enteredInitial = signal(0);
  enteredAnnual = signal(0);
  enteredExpected = signal(5);
  enteredDuration = signal(10);

  private investmentService = inject(InvestmentService);

  onSubmit() {
    const res = this.investmentService.calculateInvestmentResults(
      this.enteredInitial(),
      this.enteredAnnual(),
      this.enteredExpected(),
      this.enteredDuration()
    );
    this.enteredInitial.set(0);
    this.enteredAnnual.set(0);
    this.enteredExpected.set(5);
    this.enteredDuration.set(10);
  }
}
