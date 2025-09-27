// Simple test to check if endpoints work
const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/test', (req, res) => {
  res.json({ message: 'Test endpoint working!' });
});

app.get('/api/creator/dashboard/analytics', (req, res) => {
  const analytics = {
    totalViews: 12450,
    newFollowers: 89,
    engagementRate: 7.2,
    totalLikes: 1834,
    totalComments: 456,
    totalShares: 123,
    totalPosts: 28,
    avgViewsPerPost: 445,
    topPerformingNiche: "Tech",
    growthRate: 15.3,
    lastUpdated: new Date().toISOString()
  };
  res.json(analytics);
});

app.get('/api/creator/dashboard/posts-analytics', (req, res) => {
  const postsAnalytics = [
    {
      id: "post-1",
      content: "Just discovered this amazing new tech gadget! 🚀",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      views: 1250,
      likes: 89,
      comments: 23,
      shares: 12,
      engagementRate: 9.9,
      niche: "Tech"
    }
  ];
  res.json(postsAnalytics);
});

app.listen(3001, () => {
  console.log('Test server running on port 3001');
});