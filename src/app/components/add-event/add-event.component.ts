import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-event.component.html',
  styleUrl: './add-event.component.scss'
})
export class AddEventComponent {
  event = {
    name: '',
    date: '',
    time: '',
    location: '',
    description: ''
  };

  constructor(private eventService: EventService, private router: Router) {}

  submitForm(): void {
    if (this.isFormValid()) {
      this.eventService.addEvent(this.event);
      this.router.navigate(['/events']);
    }
  }

  isFormValid(): boolean {
    return (
      this.event.name.trim() !== '' &&
      this.event.date.trim() !== '' &&
      this.event.time.trim() !== '' &&
      this.event.location.trim() !== '' &&
      this.event.description.trim() !== ''
    );
  }

  cancel(): void {
    this.router.navigate(['/events']);
  }
}
