import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../providers/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  otpSent: boolean = false;
  constructor(public auth: AuthService, public router: Router, public formbuilder: FormBuilder) {
    this.loginForm = this.formbuilder.group({
      // name: ['',Validators.required],
      // email: ['',Validators.required],
      // password: ['',Validators],
      phoneNumber: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ]],
      otp: ['']
    });
  }

  sendOtp() {
    if (this.loginForm.get('phoneNumber')?.valid) {
      let phonenum = '+91' + this.loginForm.value.phoneNumber;
      this.auth.sendOtp({ phoneNumber: phonenum }).subscribe((res: any) => {
        if(res && res.status == 200){
          this.otpSent = true;
        }
      })
    } else {
      alert('Enter Valid Phone Number')
    }
  }

  verifyOtp() {
    if (this.loginForm.valid) {
      let phonenum = '+91' + this.loginForm.value.phoneNumber;
      this.auth.verifyOtp({ phoneNumber: phonenum,otp: this.loginForm.value.otp }).subscribe((res: any) => {
        if(res && res.status == 200){
          this.otpSent = true;
          this.router.navigate(['/admin']);
        }
      })
    } else {
      alert('Enter Valid Phone Number')
    }
  }
  resendOtp() {
    this.sendOtp();
  }
}
