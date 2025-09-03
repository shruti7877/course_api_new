// src/app/upload/upload.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UploadService } from '../services/upload.service';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Upload Request Form</h2>
    <input type="file" (change)="onFileSelected($event)" #fileInput>
    <button (click)="onUpload()" [disabled]="!selectedFile">Upload File</button>
    @if (uploading) {
      <p>Uploading...</p>
    } @if (uploadSuccess) {
      <p>File uploaded successfully! 🎉</p>
    } @if (uploadError) {
      <p>Error uploading file. Please try again. 😢</p>
    }
  `,
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {
  selectedFile: File | null = null;
  uploading = false;
  uploadSuccess = false;
  uploadError = false;

  constructor(private uploadService: UploadService) { }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  async onUpload(): Promise<void> {
    if (!this.selectedFile) {
      return;
    }

    this.uploading = true;
    this.uploadSuccess = false;
    this.uploadError = false;

    try {
      // It's recommended to use firstValueFrom in modern Angular/RxJS
      // but toPromise() is used here for brevity and readability.
      await this.uploadService.uploadFile(this.selectedFile).toPromise();
      
      console.log('File uploaded successfully');
      this.uploadSuccess = true;
    } catch (error) {
      console.error('File upload failed', error);
      this.uploadError = true;
    } finally {
      this.uploading = false;
      this.selectedFile = null;
    }
  }
}