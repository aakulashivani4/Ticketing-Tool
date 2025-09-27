import { Injectable } from '@angular/core';
import { Ticket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

 private tickets: Ticket[] = [
    { id: 1, title: 'Login Issue', description: 'Cannot login to system', priority: 'High', assignedTo: 'Alice', status: 'Open' },
    { id: 2, title: 'Email Bug', description: 'Emails not being sent', priority: 'Medium', assignedTo: 'Bob', status: 'Closed' },
  ];

  getTickets(): Ticket[] {
    return [...this.tickets]; // return a copy
  }

  addTicket(ticket: Ticket): void {
    ticket.id = this.tickets.length + 1;
    this.tickets.push(ticket);
  }

  filterTickets(priority?: string, assignedTo?: string): Ticket[] {
    return this.tickets.filter(t =>
      (!priority || t.priority === priority) &&
      (!assignedTo || t.assignedTo.toLowerCase().includes(assignedTo.toLowerCase()))
    );
  }

   getStats(): { open: number; closed: number } {
    const open = this.tickets.filter(t => t.status === 'Open').length;
    const closed = this.tickets.filter(t => t.status === 'Closed').length;

    // ⚠️ Intentional bug: swapped values
    return { open: closed, closed: open }; 
  }
}
