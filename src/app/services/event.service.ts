import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Event } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private events: Event[] = [];
  private eventsSubject = new BehaviorSubject<Event[]>(this.events);
  public events$ = this.eventsSubject.asObservable();

  getEvents(): Observable<Event[]> {
    return this.events$;
  }

  getEventById(eventId: string): Event | undefined {
    return this.events.find(event => event.id === eventId);
  }

  addEvent(event: Omit<Event, 'id'>): void {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString()
    };
    this.events.push(newEvent);
    this.eventsSubject.next([...this.events]);
  }

  updateEvent(eventId: string, updatedEvent: Omit<Event, 'id'>): void {
    const index = this.events.findIndex(event => event.id === eventId);
    if (index !== -1) {
      this.events[index] = { ...updatedEvent, id: eventId };
      this.eventsSubject.next([...this.events]);
    }
  }

  deleteEvent(eventId: string): void {
    this.events = this.events.filter(event => event.id !== eventId);
    this.eventsSubject.next([...this.events]);
  }
}
