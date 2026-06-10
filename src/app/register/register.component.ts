import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../providers/auth.service';
import { Route, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  registerForm: FormGroup;
  successmsg:any;
  constructor(private fb: FormBuilder,public auth:AuthService,public router:Router) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      let obj = this.registerForm.value;
      obj['phoneNumber'] = '+91' + this.registerForm.value.phoneNumber;
      this.auth.register(obj).subscribe((res:any) => {
        if(res && res.status == 200){
            this.successmsg = res.message;
            this.registerForm.reset();
            this.router.navigate(['/login']);
        }
      }),
      (err:any) => {
        console.log(err);
      }
    }else {
      alert('Enter Valid Details');
    }
  }
}
