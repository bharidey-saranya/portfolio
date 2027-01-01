module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const processData = (data) => {
    console.log('📬 [Portfolio Contact Inquiry Received]:', {
      name: data.name,
      email: data.email,
      subject: data.subject,
      timestamp: new Date().toISOString()
    });
    return res.status(200).json({
      success: true,
      message: `Inquiry from ${data.name || 'Visitor'} logged successfully.`
    });
  };

  if (req.body && typeof req.body === 'object') {
    return processData(req.body);
  }

  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    try {
      const data = JSON.parse(body || '{}');
      return processData(data);
    } catch (err) {
      return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
    }
  });
};
