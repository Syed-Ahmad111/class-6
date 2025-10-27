import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormBuilder,Validator,FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title ='Form Validation';
  form: FormGroup;

  constructor(private fb:FormBuilder){
    this.form = this.fb.group({
      name:['', [Validators.required, Validators.minLength(5)]],
      email:['', [Validators.required, Validators.email]],
      password:['', [Validators.required, Validators.minLength(10)]],
    })
  }

      onSubmit() {
        if (this.form.valid) {
          console.log(this.form.value);
          alert("Form Submitted Succesfully")
        }else{
          alert("try Again")
        }
      }

}
