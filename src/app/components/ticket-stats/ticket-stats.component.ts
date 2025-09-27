import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-stats',
  templateUrl: './ticket-stats.component.html',
  styleUrls: ['./ticket-stats.component.css']
})
export class TicketStatsComponent implements OnInit {

  open = 0;
  closed = 0;

  constructor(private ticketService: TicketService) { }

  ngOnInit(): void {
     const stats = this.ticketService.getStats();
    this.open = stats.open;
    this.closed = stats.closed;
  }

}
