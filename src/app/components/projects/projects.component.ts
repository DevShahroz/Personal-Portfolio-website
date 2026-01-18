import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
    title: string;
    description: string;
    technologies: string[];
    imageUrl: string;
    liveUrl?: string;
    githubUrl?: string;
}

@Component({
    selector: 'app-projects',
    imports: [CommonModule],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.css'
})
export class ProjectsComponent {
    projects: Project[] = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.',
            technologies: ['Angular', 'Node.js', 'MongoDB', 'Stripe'],
            imageUrl: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=E-Commerce+Platform',
            liveUrl: '#',
            githubUrl: '#'
        },
        {
            title: 'Task Management App',
            description: 'Collaborative project management tool with drag-and-drop functionality, real-time updates, and team collaboration features.',
            technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind'],
            imageUrl: 'https://via.placeholder.com/400x300/d946ef/ffffff?text=Task+Manager',
            liveUrl: '#',
            githubUrl: '#'
        },
        {
            title: 'AI Content Generator',
            description: 'AI-powered content creation platform leveraging OpenAI APIs for generating marketing copy, blog posts, and social media content.',
            technologies: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Prisma'],
            imageUrl: 'https://via.placeholder.com/400x300/0ea5e9/ffffff?text=AI+Generator',
            liveUrl: '#',
            githubUrl: '#'
        },
        {
            title: 'Weather Dashboard',
            description: 'Beautiful weather application with location-based forecasts, interactive maps, and detailed meteorological data visualization.',
            technologies: ['Vue.js', 'D3.js', 'Weather API', 'Chart.js'],
            imageUrl: 'https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Weather+Dashboard',
            liveUrl: '#',
            githubUrl: '#'
        },
        {
            title: 'Social Media Analytics',
            description: 'Comprehensive analytics platform for tracking social media metrics, engagement rates, and audience insights across multiple platforms.',
            technologies: ['Angular', 'Express', 'PostgreSQL', 'Chart.js'],
            imageUrl: 'https://via.placeholder.com/400x300/ec4899/ffffff?text=Analytics+Platform',
            liveUrl: '#',
            githubUrl: '#'
        },
        {
            title: 'Portfolio Builder',
            description: 'No-code portfolio builder allowing users to create stunning portfolio websites with drag-and-drop interface and customizable templates.',
            technologies: ['React', 'Node.js', 'AWS S3', 'Tailwind'],
            imageUrl: 'https://via.placeholder.com/400x300/10b981/ffffff?text=Portfolio+Builder',
            liveUrl: '#',
            githubUrl: '#'
        }
    ];
}
