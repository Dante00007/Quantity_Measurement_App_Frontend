import { Component, signal, computed, inject, HostListener } from '@angular/core';
import { MeasurementService } from '../../services/measurement.service';
import { Quantity } from '../../model/quantity.model';
import { Arithmetic } from '../../model/arithmetic.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private measurementService = inject(MeasurementService);

  activeDropdown = signal<string | null>(null);

  
  selectedType = signal<string>('Length');
  selectedOp = signal<string>('Conversion');
  
  val1 = signal<number>(0);
  unit1 = signal<string>('FEET');
  val2 = signal<number>(0);
  unit2 = signal<string>('FEET');
  targetUnit = signal<string>('INCH');

  resultValue = signal<number | string>('0.00');
  resultUnit = signal<string>('Unit');

  private unitMap: Record<string, { index: number, units: string[] }> = {
    'Length':      { index: 1, units: ['FEET', 'INCH', 'YARD', 'CENTIMETER'] },
    'Weight':      { index: 2, units: ['KILOGRAM', 'GRAM', 'POUND'] },
    'Volume':      { index: 3, units: ['LITRE', 'MILLILITRE', 'GALLON'] },
    'Temperature': { index: 4, units: ['CELSIUS', 'FAHRENHEIT'] }
  };

  types = Object.keys(this.unitMap);
  currentUnits = computed(() => this.unitMap[this.selectedType()].units);
  availableOperations = computed(() => 
    this.selectedType() === 'Temperature' ? ['Conversion'] : ['Conversion', 'Addition', 'Subtraction', 'Division']
  );

  toggleDropdown(id: string, event: Event) {
    event.stopPropagation();
    this.activeDropdown.update(current => current === id ? null : id);
  }

  selectUnit(id: string, value: string) {
    if (id === 'unit1') this.unit1.set(value);
    if (id === 'unit2') this.unit2.set(value);
    if (id === 'target') this.targetUnit.set(value);
    this.activeDropdown.set(null);
  }

  @HostListener('document:click')
  closeDropdowns() {
    this.activeDropdown.set(null);
  }

  setType(type: string) {
    this.selectedType.set(type);
    const config = this.unitMap[type];
    this.unit1.set(config.units[0]);
    this.unit2.set(config.units[0]);
    this.targetUnit.set(config.units[1] || config.units[0]);
    if (type === 'Temperature') this.selectedOp.set('Conversion');
  }

  handleCalculate() {
    const categoryIndex = this.unitMap[this.selectedType()].index;
    const q1: Quantity = { value: this.val1(), unit: this.unit1(), categoryIndex: categoryIndex };

    if (this.selectedOp() === 'Conversion') {
      this.measurementService.performConversion(q1, this.targetUnit()).subscribe({
        next: (res) => this.setResult(res),
        error: (err) => console.error(err)
      });
    } else {
      const q2: Quantity = { value: this.val2(), unit: this.unit2(), categoryIndex: categoryIndex };
      const payload: Arithmetic = { quantity1: q1, quantity2: q2 };
      const op = this.selectedOp();
      
      if (op === 'Addition') this.measurementService.performAddition(payload, this.targetUnit()).subscribe(res => this.setResult(res));
      if (op === 'Subtraction') this.measurementService.performSubtraction(payload, this.targetUnit()).subscribe(res => this.setResult(res));
      if (op === 'Division') this.measurementService.performDivision(payload, this.targetUnit()).subscribe(res => this.setResult(res));
    }
  }

  setResult(res: any) {
    this.resultValue.set(res.value.toFixed(2));
    this.resultUnit.set(res.unit);
  }
}