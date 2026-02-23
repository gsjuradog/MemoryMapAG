import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import * as PIXI from 'pixi.js';

@Component({
    selector: 'app-map',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './map.component.html'
})
export class MapComponent implements AfterViewInit, OnDestroy {
    mapId: string | null = null;
    @ViewChild('pixiContainer', { static: true }) pixiContainer!: ElementRef<HTMLDivElement>;

    private app!: PIXI.Application;

    constructor(private route: ActivatedRoute) {
        this.route.paramMap.subscribe(params => {
            this.mapId = params.get('id');
            // In a real app, query DB for map details here
        });
    }

    async ngAfterViewInit() {
        this.app = new PIXI.Application();
        await this.app.init({
            resizeTo: this.pixiContainer.nativeElement,
            backgroundColor: 0xd4d4d4,
            resolution: window.devicePixelRatio || 1,
            autoDensity: true
        });

        this.pixiContainer.nativeElement.appendChild(this.app.canvas);

        // Create a temporary text to show it's working
        const style = new PIXI.TextStyle({
            fontFamily: 'Arial',
            fontSize: 36,
            fontWeight: 'bold',
            fill: [0xffffff, 0x00ff99],
            stroke: { color: 0x4a1850, width: 5 }
        });
        const richText = new PIXI.Text({ text: `Map ID: ${this.mapId}`, style });
        richText.x = 50;
        richText.y = 50;
        this.app.stage.addChild(richText);
    }

    ngOnDestroy() {
        if (this.app) {
            this.app.destroy(true, { children: true, texture: true, context: true });
        }
    }
}
