import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SidenavComponent } from './dashboard/components/sidenav/sidenav.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, SidenavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'dashboard';
}
