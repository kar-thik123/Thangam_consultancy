import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';
import { DataService } from '../../services/data.service';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { environment } from '../../../environments/environment';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeroComponent, SafeUrlPipe],
  templateUrl: './contact.component.html'
})
export class ContactComponent implements OnInit, AfterViewInit {
  googleScriptUrl = environment.googleScriptUrl;

  formStatus: 'idle' | 'sending' | 'success' | 'error' = 'idle';
  formMessage = '';

  model = { fname:'', lname:'', email:'', phone:'', company:'', service:'', message:'' };

  serviceOptions = [
    'ISO 9001:2015 – Quality Management',
    'ISO 14001:2015 – Environmental Management',
    'ISO 45001:2018 – OH&S Management',
    'ISO 22000:2018 – Food Safety',
    'ISO 27001:2022 – Information Security',
    'IATF 16949 – Automotive',
    'ISO 13485 – Medical Devices',
    'HACCP / GMP',
    'ISO 50001 – Energy Management',
    'IMS – Integrated Management',
    'Training Programs',
    'Environmental Monitoring',
    'PCB / Factory License',
    'Other'
  ];

  constructor(
    public data: DataService,
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit() {
    this.title.setTitle('Contact Us – Thangam Consulting');
    this.meta.updateTag({ name: 'description', content: 'Get in touch with Thangam Consulting for ISO certification consultancy, training enquiries, or compliance support in Coimbatore.' });
  }

  ngAfterViewInit() { setTimeout(() => this.reveal.init(), 200); }

  async onSubmit(form: NgForm) {
    if (form.invalid) {
      alert('Please fill in all the required fields marked with * before submitting.');
      return;
    }

    this.formStatus = 'sending';

    const payload = {
      key:     environment.secretKey,
      fname:   this.model.fname,
      lname:   this.model.lname,
      email:   this.model.email,
      phone:   this.model.phone,
      company: this.model.company,
      service: this.model.service,
      message: this.model.message
    };

    // Send JSON as a plain string body — no Content-Type header needed.
    // In no-cors mode the browser allows string bodies; the raw JSON string
    // still arrives intact in e.postData.contents on the GAS side.
    if (this.googleScriptUrl && !this.googleScriptUrl.startsWith('PASTE_')) {
      try {
        await fetch(this.googleScriptUrl, {
          method: 'POST',
          mode:   'no-cors',
          body:   JSON.stringify(payload)   // ← plain string, no Content-Type header
        });

        this.formStatus  = 'success';
        this.formMessage = 'Thank you! Your enquiry has been received. We will contact you within 24 hours.';
        form.resetForm();
      } catch {
        this.formStatus  = 'error';
        this.formMessage = 'Could not submit your enquiry. Please call or email us directly.';
      }
    } else {
      // Mailto fallback (used until the Google Script URL is configured)
      const subject = encodeURIComponent(`New Enquiry from ${this.model.fname} ${this.model.lname} – Thangam Consulting`);
      const body    = encodeURIComponent(
        `Name: ${this.model.fname} ${this.model.lname}\nEmail: ${this.model.email}\nPhone: ${this.model.phone}\nCompany: ${this.model.company}\nService: ${this.model.service}\n\nMessage:\n${this.model.message}`
      );
      window.location.href = `mailto:${this.data.email}?subject=${subject}&body=${body}`;
      this.formStatus  = 'success';
      this.formMessage = 'Your email client has opened. Thank you!';
    }
  }
}
