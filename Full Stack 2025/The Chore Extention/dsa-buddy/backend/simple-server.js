const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running!' });
});

app.post('/solve', (req, res) => {
  const { problem, title, platform } = req.body;
  
  res.json({
    summary: `This ${platform} problem can be solved efficiently using appropriate data structures.`,
    hints: [
      "Consider what data structure gives you O(1) lookup time",
      "Think about the relationship between elements you're looking for"
    ],
    videos: [
      {
        title: `${title} - Solution Explained`,
        url: "https://youtube.com/watch?v=example",
        author: "Coding Tutorial",
        duration: "10:15"
      }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Simple test server running on port ${PORT}`);
});