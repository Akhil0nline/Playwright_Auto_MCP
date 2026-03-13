const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Serve the test report at root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'test-report.html'));
});

// Also serve it at /report for clarity
app.get('/report', (req, res) => {
  res.sendFile(path.join(__dirname, 'test-report.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Test Report Server is running' });
});

app.listen(PORT, () => {
  console.log(`🧪 Test Report Server is running!`);
  console.log(`📋 Access the report at: http://localhost:${PORT}`);
  console.log(`📊 Or visit: http://localhost:${PORT}/report`);
  console.log(`\n✅ The report is now accessible to other users on your network!`);
  console.log(`   Use your machine's IP address instead of localhost to access from other devices.`);
});
