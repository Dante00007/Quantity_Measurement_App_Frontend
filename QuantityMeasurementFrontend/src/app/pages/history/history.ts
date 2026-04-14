import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { MeasurementHistory } from '../../model/measurementHistory.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-history',
  imports: [DatePipe],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History implements OnInit {
  userService = inject(UserService);
  historyList = signal<MeasurementHistory[]>([]);

  selectedCategory = signal<string>('Length'); 
  categories = ['Length', 'Weight', 'Temperature', 'Volume'];

  filteredHistory = computed(() => {
    return this.historyList().filter(item => 
      item.category.toLowerCase().includes(this.selectedCategory().toLowerCase()) ||
      item.operation === this.selectedCategory() 
    );
  });

  ngOnInit(): void {
    this.userService.getHistory().subscribe({
      next: (response:any) => {
        console.log('History:', response);
        this.historyList.set(response.history);
      },
      error: (error) => {
        console.error('Error fetching history:', error);
      }
    });
  }

  getSymbol(operation: string): string {
    switch (operation.toLowerCase()) {
      case 'addition': return '+';
      case 'subtraction': return '-';
      case 'divide': return '÷';
      default: return '➔';
    }
  }

  setCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
