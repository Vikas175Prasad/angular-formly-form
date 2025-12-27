import { Component } from '@angular/core';
import { FieldType } from '@ngx-formly/core';

@Component({
  selector: 'app-custom-file-upload',
  imports: [],
  templateUrl: './custom-file-upload.html',
  styleUrl: './custom-file-upload.css',
})
export class CustomFileUpload extends FieldType {

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    this.formControl?.setValue(this.props['multiple'] ? files : files?.[0]);
    this.formControl?.markAsTouched();
  }
}
