import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FieldType } from '@ngx-formly/core';

@Component({
  selector: 'app-custom-button',
  imports: [NgClass],
  templateUrl: './custom-button.html',
  styleUrl: './custom-button.css',
})
export class CustomButton extends FieldType {

  onClick($event: Event) {
    if (this.props?.['onClick']()) {
      this.props['onClick']($event);
    }
  }
}
