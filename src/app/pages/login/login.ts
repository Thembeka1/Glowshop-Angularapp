import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import {

  FormBuilder,

  ReactiveFormsModule,

  Validators,

  FormGroup

} from '@angular/forms';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [

    CommonModule,

    ReactiveFormsModule

  ],

  templateUrl: './login.html',

  styleUrls: ['./login.css']

})

export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    this.loginForm = this.fb.group({

      email: [

        '',

        [

          Validators.required,

          Validators.email

        ]

      ],

      password: [

        '',

        [

          Validators.required,

          Validators.minLength(6)

        ]

      ]

    });

  }

  login(){

    console.log(this.loginForm.value);

    const user = JSON.parse(

      localStorage.getItem('user') || '{}'

    );

    console.log(user);

    alert('Login Successful');

  }

}