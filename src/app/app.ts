import { Component, signal } from '@angular/core';
import { AbstractControl, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { FormlyFieldConfig, FormlyForm } from '@ngx-formly/core';
import { distinctUntilChanged, map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormlyForm, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  form = new FormGroup({});
  model = { name: '', email: '', phone: '', ip: '' };
  fields: FormlyFieldConfig[] = [
    {
      key: 'name',
      type: 'input',
      props: {
        label: 'Full Name',
        required: true,
        minLength: 8,
        placeholder: 'Enter full name',
      },
    },
    {
      key: 'phone',
      type: 'input',
      props: {
        label: 'Phone',
        required: true,
        minLength: 10,
        placeholder: 'Enter phone',
      },
      validators: {
        phone: {
          expression: (c: AbstractControl) => /^\d+$/.test(c.value),
          message: (error: any, field: FormlyFieldConfig) =>
            `"${field.formControl?.value}" is not a valid phone number`,
        },
      },
      validation: {
        messages: {
          minlength: (error) => `Phone number must be at least ${error.requiredLength} digits`,
        },
      },
    },
    {
      key: 'ip',
      type: 'input',
      props: {
        label: 'Website IP Address',
        required: true,
        placeholder: 'Enter IP address',
      },
      validators: {
        validation: ['ip'],
      },
    },
    {
      key: 'email',
      type: 'input',
      props: {
        label: 'Email address',
        placeholder: 'Enter email',
        required: true,
      },
      expressions: {
        hide: (field: FormlyFieldConfig) => {
          return field.model?.name === '';
        },
      },
    },
    {
      key: 'resume',
      type: 'file',
      props: {
        label: 'Upload Resume',
        required: true,
        accept: '.pdf,.doc,.docx',
      },
      validators: {
        validation: ['fileSize', 'fileType'],
      },
    },
    //   {
    // key: 'file',
    // type: 'input',
    // props: {
    //   type: 'file',
    //   label: 'Upload File',
    // },
    // }
    {
      key: 'Select',
      type: 'select',
      props: {
        label: 'Select',
        placeholder: 'Select',
        description: 'Description',
        required: true,
        options: [
          { value: 1, label: 'Option 1' },
          { value: 2, label: 'Option 2' },
          { value: 3, label: 'Option 3' },
          { value: 4, label: 'Option 4', disabled: true },
        ],
      },
    },
    {
      key: 'select_multi',
      type: 'select',
      props: {
        label: 'Select Multiple',
        placeholder: 'Placeholder',
        description: 'Description',
        required: true,
        multiple: true,
        selectAllOption: 'Select All',
        options: [
          { value: 1, label: 'Option 1' },
          { value: 2, label: 'Option 2' },
          { value: 3, label: 'Option 3' },
          { value: 4, label: 'Option 4', disabled: true },
        ],
      },
    },
    {
      key: 'sport',
      type: 'select',
      props: {
        label: 'Sport',
        options: [
          { id: '1', name: 'Soccer' },
          { id: '2', name: 'Basketball' },
        ],
        valueProp: 'id',
        labelProp: 'name',
      },
    },
    {
      key: 'team',
      type: 'select',
      props: {
        label: 'Team',
        options: [],
        valueProp: 'id',
        labelProp: 'name',
      },
      hooks: {
        onInit: (field: any) => {
          const teams = [
            { id: '1', name: 'Bayern Munich', sportId: '1' },
            { id: '2', name: 'Real Madrid', sportId: '1' },
            { id: '3', name: 'Cleveland', sportId: '2' },
            { id: '4', name: 'Miami', sportId: '2' },
          ];

          const sportControl = field.parent.get('sport').formControl;
          field.props.options = sportControl.valueChanges.pipe(
            startWith(sportControl.value),
            distinctUntilChanged(),
            map(() => {
              const sportId = sportControl.value;
              const options = teams.filter((team) => team.sportId === sportId);
              if (!options.find((option) => sportId === option.id)) {
                field.formControl.setValue(null);
              }

              return options;
            })
          );
        },
      },
    },
    {
      key: 'player',
      type: 'select',
      props: {
        label: 'Player',
        options: [],
        valueProp: 'id',
        labelProp: 'name',
      },
      hooks: {
        onInit: (field: any) => {
          const players = [
            { id: '1', name: 'Bayern Munich (Player 1)', teamId: '1' },
            { id: '2', name: 'Bayern Munich (Player 2)', teamId: '1' },
            { id: '3', name: 'Real Madrid (Player 1)', teamId: '2' },
            { id: '4', name: 'Real Madrid (Player 2)', teamId: '2' },
            { id: '5', name: 'Cleveland (Player 1)', teamId: '3' },
            { id: '6', name: 'Cleveland (Player 2)', teamId: '3' },
            { id: '7', name: 'Miami (Player 1)', teamId: '4' },
            { id: '8', name: 'Miami (Player 2)', teamId: '4' },
          ];

          const teamControl = field.parent.get('team').formControl;
          field.props.options = teamControl.valueChanges.pipe(
            startWith(teamControl.value),
            distinctUntilChanged(),
            map(() => {
              const teamId = teamControl.value;
              const options = players.filter((team) => team.teamId === teamId);
              if (!options.find((option) => teamId === option.id)) {
                field.formControl.setValue(null);
              }

              return options;
            })
          );
        },
      },
    },
    {
      key: 'proceed',
      type: 'button',
      // className: 'btn btn-primary',
      props: {
        text: 'Proceed',
        btnType: 'primary',
        onClick: () => {
          console.log(this.form.controls);
          this.onProceed();
        },
      },
    },
  ];

  onSubmit(model: any) {
    console.log(model);
  }

  onProceed() {}
}
