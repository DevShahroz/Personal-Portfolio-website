import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
    selector: 'app-contact',
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css'
})
export class ContactComponent {
    contactForm: FormGroup;
    isSubmitting = false;
    submitSuccess = false;
    submitError = false;
    errorMessage = '';

    // EmailJS Configuration - Replace with your actual credentials
    private emailJsConfig = {
        serviceId: 'YOUR_SERVICE_ID',
        templateId: 'YOUR_TEMPLATE_ID',
        publicKey: 'YOUR_PUBLIC_KEY'
    };

    constructor(private fb: FormBuilder) {
        this.contactForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            subject: ['', [Validators.required, Validators.minLength(5)]],
            message: ['', [Validators.required, Validators.minLength(10)]]
        });
    }

    get f() {
        return this.contactForm.controls;
    }

    async onSubmit() {
        if (this.contactForm.invalid) {
            this.contactForm.markAllAsTouched();
            return;
        }

        this.isSubmitting = true;
        this.submitSuccess = false;
        this.submitError = false;
        this.errorMessage = '';

        try {
            // Send email using EmailJS
            const response = await emailjs.send(
                this.emailJsConfig.serviceId,
                this.emailJsConfig.templateId,
                {
                    from_name: this.contactForm.value.name,
                    from_email: this.contactForm.value.email,
                    subject: this.contactForm.value.subject,
                    message: this.contactForm.value.message,
                    to_name: 'Your Name' // Replace with your name
                },
                this.emailJsConfig.publicKey
            );

            console.log('Email sent successfully:', response);
            this.submitSuccess = true;
            this.contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                this.submitSuccess = false;
            }, 5000);

        } catch (error: any) {
            console.error('Email send error:', error);
            this.submitError = true;
            this.errorMessage = 'Failed to send message. Please try again or contact me directly via email.';

            // Hide error message after 7 seconds
            setTimeout(() => {
                this.submitError = false;
            }, 7000);
        } finally {
            this.isSubmitting = false;
        }
    }

    getErrorMessage(field: string): string {
        const control = this.contactForm.get(field);
        if (!control || !control.touched) return '';

        if (control.hasError('required')) {
            return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
        }
        if (control.hasError('email')) {
            return 'Please enter a valid email address';
        }
        if (control.hasError('minlength')) {
            const minLength = control.errors?.['minlength'].requiredLength;
            return `${field.charAt(0).toUpperCase() + field.slice(1)} must be at least ${minLength} characters`;
        }
        return '';
    }
}
