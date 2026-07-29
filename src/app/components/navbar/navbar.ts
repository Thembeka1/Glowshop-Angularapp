import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit {

  count = 0;
  isLoggedIn = false;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.cartService.cartCount$.subscribe(value => {
      this.count = value;
    });

    this.checkLogin();

  }

  checkLogin() {
    this.isLoggedIn = localStorage.getItem('loggedIn') === 'true';
  }

  handleUserClick() {

    if (this.isLoggedIn) {
  
      const confirmLogout = confirm('Are you sure you want to log out?');
  
      if (!confirmLogout) {
        return;
      }
  
      localStorage.removeItem('loggedIn');
      localStorage.removeItem('currentUser');
  
      this.isLoggedIn = false;
  
      alert('You have been logged out successfully.');
  
      this.router.navigate(['/login']);
  
    } else {
  
      this.router.navigate(['/login']);
  
    }
  
  }

  }

