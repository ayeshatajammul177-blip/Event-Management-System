import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-edit-event',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-event.component.html',
  styleUrl: './edit-event.component.scss'
})
export class EditEventComponent implements OnInit {
  event = {
    name: '',
    date: '',
    time: '',
    location: '',
    description: ''
  };
  eventId: string | null = null;
  isLoading: boolean = true;
  notFound: boolean = false;

  constructor(
    private eventService: EventService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.eventId = params['id'];
      if (this.eventId) {
        const foundEvent = this.eventService.getEventById(this.eventId);
        if (foundEvent) {
          this.event = {
            name: foundEvent.name,
            date: foundEvent.date,
            time: foundEvent.time,
            location: foundEvent.location,
            description: foundEvent.description
          };
          this.isLoading = false;
        } else {
          this.notFound = true;
          this.isLoading = false;
        }
      }
    });
  }

  submitForm(): void {
    if (this.isFormValid() && this.eventId) {
      this.eventService.updateEvent(this.eventId, this.event);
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
