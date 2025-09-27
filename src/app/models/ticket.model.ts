export class Ticket {
   
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  assignedTo: string;
  status: 'Open' | 'Closed';
}
