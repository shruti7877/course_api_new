import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadComponent } from './upload/upload.component'; // No need for RouterOutlet

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UploadComponent], // Removed RouterOutlet
  templateUrl: './app.component.html', // Make sure this file exists, or remove this line
})
export class AppComponent {
  title = 'CourseApi-App';
}