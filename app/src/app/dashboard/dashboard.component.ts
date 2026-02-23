import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'primeng/carousel';
import { CardModule } from 'primeng/card';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, CarouselModule, CardModule, RouterModule],
    templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
    recentPins = [
        { title: 'Satellite', icon: 'pi pi-compass' },
        { title: 'Planet', icon: 'pi pi-globe' },
        { title: 'Spaceship', icon: 'pi pi-send' },
        { title: 'Satellite', icon: 'pi pi-compass' },
        { title: 'Planet', icon: 'pi pi-globe' }
    ];

    maps = [
        { id: '1', name: 'Pirate Waters', icon: 'pi pi-map' },
        { id: '2', name: 'Milky Way', icon: 'pi pi-star' },
        { id: '3', name: 'Fantasy', icon: 'pi pi-heart' },
        { id: '4', name: 'Into the Woods', icon: 'pi pi-image' }
    ];
}
