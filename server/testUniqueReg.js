const run = async () => {
  try {
    const uniqueEmail = `user-${Date.now()}@test.com`;
    const payload = {
      name: 'Test User',
      email: uniqueEmail,
      password: 'password123',
      confirmPassword: 'password123',
    };
    
    console.log(`Testing registration with email: ${uniqueEmail}`);
    
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    
    const body = await res.text();
    console.log(`Status: ${res.status}`);
    console.log(`Response: ${body}`);
    
    if (res.status === 201) {
      // Now check if data is in DB
      const checkRes = await fetch(`http://localhost:5000/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: uniqueEmail,
          password: 'password123',
        }),
      });
      const checkBody = await checkRes.text();
      console.log(`Login test - Status: ${checkRes.status}`);
      console.log(`Login response: ${checkBody}`);
    }
  } catch (err) {
    console.error('ERR', err.message);
  }
};

run();
