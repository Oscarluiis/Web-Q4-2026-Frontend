import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports:[
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl:'./login.html',
  styleUrl: './login.css'
})

export class LoginComponent{
  email: string = '';
  password: string = '';

  errorMessage: string = '';

  isLoading:boolean = false;

  constructor(private authService: AuthService,private router: Router) { }

  onLogin(){
    this.errorMessage = '';
    this.isLoading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.authService.saveToken(response.token);
        this.router.navigate(['/task']);
      },
      error: () => {
        this.errorMessage = 'Crendenciales Invalidas. Intenta de nuevo';
        this.isLoading = false;
      }
    });
  }
}
