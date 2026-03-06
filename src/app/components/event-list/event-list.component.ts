import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';
import { Observable } from 'rxjs';
                                                         
@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.scss'
})
export class EventListComponent implements OnInit {
  events$!: Observable<Event[]>;

  constructor(private eventService: EventService, private router: Router) {}

  ngOnInit(): void {
    this.events$ = this.eventService.getEvents();
  }

  editEvent(eventId: string): void {
    this.router.navigate(['/edit-event', eventId]);
  }

  deleteEvent(eventId: string): void {
    this.eventService.deleteEvent(eventId);
  }
}
