import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [NgIf, FormsModule]
})
export class App {

  // Section 1 variables
  sentence: string = '';
  vowelCount: number | null = null;
  consonantCount: number | null = null;

  // Section 2 variables
  weight: number | null = null;
  heightFt: number | null = null;
  heightIn: number | null = null;
  bmi: string | null = null;

  // Vowel & Consonant Counter
  analyzeText() {
    if (this.sentence.trim() === '') {
      alert('Please enter a sentence.');
      return;
    }

    let vowels = 0;
    let consonants = 0;
    const letters = this.sentence.toLowerCase();

    for (let i = 0; i < letters.length; i++) {
      const ch = letters[i];
      if (ch >= 'a' && ch <= 'z') {
        if ('aeiou'.includes(ch)) {
          vowels++;
        } else {
          consonants++;
        }
      }
    }

    this.vowelCount = vowels;
    this.consonantCount = consonants;
  }

  // BMI Calculator
  calculateBMI() {
    if (!this.weight || !this.heightFt || this.heightIn === null) {
      alert('Please fill in all fields.');
      return;
    }

    const totalInches = (this.heightFt * 12) + this.heightIn;
    const bmiValue = (this.weight / (totalInches * totalInches)) * 703;
    this.bmi = bmiValue.toFixed(1);
  }
}