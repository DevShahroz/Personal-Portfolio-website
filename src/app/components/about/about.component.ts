import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-about',
    imports: [CommonModule],
    templateUrl: './about.component.html',
    styleUrl: './about.component.css'
})
export class AboutComponent {
    skills = [
        { name: 'Angular', level: 90 },
        { name: 'TypeScript', level: 90 },
        { name: 'Node.js', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'MongoDB', level: 80 },
        { name: 'Docker', level: 75 },
        { name: 'AWS', level: 70 }
    ];
}
