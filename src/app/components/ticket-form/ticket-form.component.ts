import { Component } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { Ticket } from '../../models/ticket.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ticket-form',
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css']
})
export class TicketFormComponent {

 ticket: Ticket = {
    id: 0,
    title: '',
    description: '',
    priority: 'Low',
    assignedTo: '',
    status: 'Open'
  };

  constructor(private ticketService: TicketService) {}
 submitForm() {
    if (!this.ticket.title.trim() || !this.ticket.assignedTo.trim()) {
      alert('Title and Assigned User are required');
      return;
    }
    this.ticketService.addTicket({...this.ticket});
    alert('Ticket added successfully');
    this.ticket = { id: 0, title: '', description: '', priority: 'Low', assignedTo: '', status: 'Open' };
  }
}
