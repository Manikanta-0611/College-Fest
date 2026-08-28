import { lookupTicketAPI } from '../frontend/src/services/apiService.js';

async function verify() {
  console.log('====================================================');
  console.log('       HACKNOVA 2027 TICKET RETRIEVAL VERIFICATION  ');
  console.log('====================================================\n');

  const testQueries = [
    'badigarmanikanta01@gmail.com',
    'BADIGARMANIKANTA01@GMAIL.COM',
    '  aissamkabab@gmail.com  ',
    'debug.1787893158986@test.com',
    'HNK27-BCA-6538',
    '6362634468'
  ];

  for (const q of testQueries) {
    console.log(`🔍 Searching for: "${q}"...`);
    const ticket = await lookupTicketAPI(q);
    if (ticket) {
      console.log(`✅ SUCCESS! Found Ticket: ${ticket.ticketId}`);
      console.log(`   Name: ${ticket.name}`);
      console.log(`   Email: ${ticket.email}`);
      console.log(`   College: ${ticket.college}`);
      console.log(`   Events: ${ticket.selectedEvents.join(', ')}`);
      console.log(`   Registered Date: ${ticket.registeredAt}\n`);
    } else {
      console.error(`❌ FAILED! No ticket found for query: "${q}"\n`);
    }
  }
}

verify();
