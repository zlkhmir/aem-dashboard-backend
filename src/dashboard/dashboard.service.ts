import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  getDashboardData() {
    return {
      chartDonut: [
        { name: 'Completed', value: 40 },
        { name: 'Pending', value: 35 },
        { name: 'Failed', value: 25 }
      ],
      chartbar: [
        { name: 'Jan', value: 30 },
        { name: 'Feb', value: 60 },
        { name: 'Mar', value: 55 },
        { name: 'Apr', value: 25 },
        { name: 'May', value: 45 },
        { name: 'Jun', value: 10 },
        { name: 'Jul', value: 60 }
      ],
      tableUsers: [
        { id: 1, firstName: 'Bront', lastName: 'Palarae', userName: '@bront_palarae'},
        { id: 2, firstName: 'Alysa', lastName: 'Sofia', userName: '@alyssa_sofia' },
        { id: 3, firstName: 'Intan', lastName: 'Payung', userName: '@intan_payung' }
      ]
    };
  }
}