import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  openSidebarMenu: boolean = false;
  openSidebar() {
    this.openSidebarMenu = true;
  }

  closeSidebar() {
    this.openSidebarMenu = false;
    const sidebar = document.querySelector('.side-menu');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    const overlay = document.querySelector('.overlay');
    if (overlay) {
      overlay.classList.remove('show');
    }
  }
}
