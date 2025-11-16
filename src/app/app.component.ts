import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { LoginService } from './services/login.service';


@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLinkWithHref],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'dashboard';
  // Signal para controlar abertura/fechamento da sidenav
  isOpen = signal(false);
  loginService = inject(LoginService);
  isLogedIn = false;
  // Breakpoint lg do Tailwind (1024px)
  private readonly LG_BREAKPOINT = 1024;

  // Computed signal para verificar se está em tela grande
  isLargeScreen = signal(false);

  ngOnInit(): void {
    // Verifica tamanho da tela ao iniciar
     this.loginService.isLoggedIn$.subscribe(isLoggedIn => {
       this.isLogedIn = isLoggedIn;
     });
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkScreenSize();
  }

  private checkScreenSize(): void {   //SSR-friendly.
    if (typeof window !== 'undefined') {
      const isLarge = window.innerWidth >= this.LG_BREAKPOINT;
      this.isLargeScreen.set(isLarge);
      
      // Em telas grandes, abre automaticamente
      if (isLarge) {
        this.isOpen.set(true);
      }
    }
  }

  toggleSidenav(): void {
    this.isOpen.update(value => !value);
  }

  closeSidenav(): void {
    // Fecha apenas em telas pequenas/médias
    if (!this.isLargeScreen()) {
      this.isOpen.set(false);
    }
  }
}
