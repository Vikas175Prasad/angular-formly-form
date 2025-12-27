import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FormlyFieldConfig, provideFormlyCore } from '@ngx-formly/core';
import { withFormlyBootstrap } from '@ngx-formly/bootstrap';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { CustomFileUpload } from './custom-file-upload/custom-file-upload';
import { CustomButton } from './custom-button/custom-button';

export function IpValidatorMessage(error: any, field: FormlyFieldConfig) {
  return `"${field.formControl?.value}" is not a valid IP Address`;
}

export function IpValidator(control: AbstractControl): ValidationErrors {
  return /(\d{1,3}\.){3}\d{1,3}/.test(control.value) ? {} : { ip: true };
}

export function fileSizeValidator(c: any): ValidationErrors {
  return !c.value || c.value.size <= 2 * 1024 * 1024 ? {} : { fileSize: true };
}

export function fileTypeValidator(c: any): ValidationErrors {
  return !c.value ||
    [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ].includes(c.value.type)
    ? {}
    : { fileType: true };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideFormlyCore([
      {
        validators: [
          { name: 'ip', validation: IpValidator },
          { name: 'fileSize', validation: fileSizeValidator },
          { name: 'fileType', validation: fileTypeValidator },
        ],
        validationMessages: [
          { name: 'required', message: 'This field is required' },
          { name: 'ip', message: IpValidatorMessage },
          { name: 'fileType', message: 'Only PDF or Word files allowed' },
          { name: 'fileSize', message: 'File must be less than 2MB' },
        ],
        types: [
          {
            name: 'file',
            component: CustomFileUpload,
            wrappers: ['form-field'],
          },
          {
            name: 'button',
            component: CustomButton,
            wrappers: ['form-field'],
            defaultOptions: {
              props: {
                btnType: 'default',
                type: 'button',
              },
            },
            
          },
        ],
      },

      ...withFormlyBootstrap(),
      
    ]),
  ],
};
