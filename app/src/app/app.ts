import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import { DialogModule } from 'primeng/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule, DrawerModule, ButtonModule, InputTextModule, AvatarModule, DialogModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'app';
  sidebarVisible: boolean = false;
  addPinVisible: boolean = false;

  newPinName: string = '';
  selectedIcon: string | null = null;

  icons = [
    { id: 'book', name: 'Spellbook', class: 'text-purple-600 pi pi-book' },
    { id: 'medusa', name: 'Medusa', class: 'text-green-600 pi pi-eye' },
    { id: 'scroll', name: 'Scroll', class: 'text-orange-400 pi pi-file' },
    { id: 'elf', name: 'Elf', class: 'text-pink-500 pi pi-user' }
  ];

  selectIcon(id: string) {
    this.selectedIcon = id;
  }

  createRandom() {
    this.newPinName = `Memory ${Math.floor(Math.random() * 1000)}`;
    this.selectedIcon = this.icons[Math.floor(Math.random() * this.icons.length)].id;
  }

  createPin() {
    console.log('Pin Created:', this.newPinName, this.selectedIcon);
    this.addPinVisible = false;
    this.newPinName = '';
    this.selectedIcon = null;
  }
}
