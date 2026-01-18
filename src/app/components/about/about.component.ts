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
        { name: 'TypeScript', level: 88 },
        { name: 'Node.js', level: 85 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 82 },
        { name: 'Docker', level: 75 },
        { name: 'AWS', level: 70 }
    ];
}
