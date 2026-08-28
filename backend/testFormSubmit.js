import dotenv from 'dotenv';
dotenv.config();

async function simulateFormSubmit() {
  console.log('Testing frontend form submission payload to http://localhost:5000/api/register...');

  const payload = {
    name: 'Amit Patel',
    email: `amit.${Date.now()}@gmail.com`,
    phone: '9876543219',
    college: 'KLE Society Degree College, Gangavathi',
    department: 'BCA',
    year: '2nd Year',
    selectedEventIds: ['hackathon', 'webcraft']
  };

  try {
    const res = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log('Response Status:', res.status);
    console.log('Response Data:', JSON.stringify(data, null, 2));

    if (res.ok) {
      console.log('✅ Form submission successful! Participant saved to Supabase:', data.ticket.name);
    } else {
      console.error('❌ Server returned error:', data.error);
    }
  } catch (err) {
    console.error('❌ Request failed:', err.message);
  }
}

simulateFormSubmit();
