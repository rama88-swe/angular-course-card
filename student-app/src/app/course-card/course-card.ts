import { Component } from '@angular/core';

@Component({
  selector: 'app-course-card',
  imports: [],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCard {
  courseName = 'Angular Fundamentals';
  courseImage = 'https://angular.io/assets/images/logos/angular/angular.svg';
  studentName = '';
  courseTopics: string[] = [
    'Components',
    'Data Binding',
    'Control Flow',
  ];

  onNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.studentName = input.value.trim();
  }
}
