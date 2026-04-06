import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <header class="navbar">
      <div class="nav-container">
        <a routerLink="/" class="logo">
          <span class="dot"></span> MY-STORE
        </a>
        
        <div class="nav-links">
          <a routerLink="/" 
             routerLinkActive="active" 
             [routerLinkActiveOptions]="{exact: true}" 
             class="nav-item">Products</a>
          
          <a routerLink="/cart" 
             routerLinkActive="active" 
             class="nav-item cart-btn">
             Cart 🛒
          </a>
        </div>
      </div>
    </header>

    <main class="main-layout">
      <div class="content-wrapper">
        <router-outlet></router-outlet>
      </div>
    </main>
  `,
  styles: [`
    :host {
      --primary: #2d3436;
      --accent: #0984e3;
      --bg: #f5f6fa;
      display: block;
      font-family: 'Segoe UI', Roboto, sans-serif;
    }

    .navbar {
      background: white;
      height: 65px;
      display: flex;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .nav-container {
      width: 100%;
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.25rem;
      font-weight: 800;
      text-decoration: none;
      color: var(--primary);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .dot {
      width: 8px;
      height: 8px;
      background: var(--accent);
      border-radius: 50%;
    }

    .nav-links {
      display: flex;
      gap: 25px;
      align-items: center;
    }

    .nav-item {
      text-decoration: none;
      color: #636e72;
      font-weight: 500;
      font-size: 0.95rem;
      transition: 0.2s;
    }

    .nav-item:hover { color: var(--accent); }

    .nav-item.active {
      color: var(--primary);
      font-weight: 700;
      position: relative;
    }

    .nav-item.active::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--accent);
    }

    .cart-btn {
      background: var(--primary);
      color: white !important;
      padding: 8px 18px;
      border-radius: 20px;
      font-size: 0.85rem;
    }

    .cart-btn:hover {
      background: var(--accent);
      transform: translateY(-1px);
    }

    .main-layout {
      background-color: var(--bg);
      min-height: calc(100vh - 65px);
      padding: 30px 0;
    }

    .content-wrapper {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 20px;
    }
  `]
})
export class AppComponent { }