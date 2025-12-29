const axios = require('axios');

class VideoService {
  constructor() {
    this.youtubeApiKey = process.env.YOUTUBE_API_KEY;
    this.hasYouTubeAPI = this.youtubeApiKey && this.youtubeApiKey !== 'your_youtube_api_key_here';
    
    if (this.hasYouTubeAPI) {
      console.log('✅ YouTube API service initialized');
    } else {
      console.log('⚠️  Using mock video service (set YOUTUBE_API_KEY for real API)');
    }
  }

  async searchVideos(title, platform = '', maxResults = 3) {
    if (!this.hasYouTubeAPI) {
      return this.getMockVideos(title, platform);
    }

    try {
      const searchQuery = this.buildSearchQuery(title, platform);
      
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          part: 'snippet',
          q: searchQuery,
          type: 'video',
          maxResults: maxResults,
          order: 'relevance',
          key: this.youtubeApiKey,
          safeSearch: 'strict'
        }
      });

      const videos = response.data.items.map(item => ({
        title: this.cleanVideoTitle(item.snippet.title),
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        author: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.medium?.url,
        publishedAt: item.snippet.publishedAt,
        description: item.snippet.description?.substring(0, 100) + '...'
      }));

      // Get video durations
      const videoIds = response.data.items.map(item => item.id.videoId).join(',');
      const detailsResponse = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
        params: {
          part: 'contentDetails',
          id: videoIds,
          key: this.youtubeApiKey
        }
      });

      // Add duration to videos
      detailsResponse.data.items.forEach((item, index) => {
        if (videos[index]) {
          videos[index].duration = this.formatDuration(item.contentDetails.duration);
        }
      });

      return videos;

    } catch (error) {
      console.error('Error searching YouTube videos:', error);
      
      // Fallback to mock data on API error
      return this.getMockVideos(title, platform);
    }
  }

  buildSearchQuery(title, platform) {
    let query = title;
    
    // Add relevant keywords based on platform and problem type
    const keywords = [
      'algorithm', 'solution', 'explanation', 'coding', 'programming'
    ];
    
    // Add platform-specific terms
    if (platform === 'leetcode') {
      keywords.push('leetcode');
    } else if (platform === 'geeksforgeeks') {
      keywords.push('geeksforgeeks', 'gfg');
    } else if (platform === 'codeforces') {
      keywords.push('codeforces');
    }
    
    // Add general DSA terms
    keywords.push('data structures', 'algorithms', 'interview');
    
    // Build search query
    query += ' ' + keywords.slice(0, 3).join(' ');
    
    return query;
  }

  cleanVideoTitle(title) {
    // Remove common YouTube clickbait and clean up title
    return title
      .replace(/\[.*?\]/g, '') // Remove brackets
      .replace(/\(.*?\)/g, '') // Remove parentheses  
      .replace(/\|.*$/, '')    // Remove everything after |
      .replace(/\s+/g, ' ')    // Normalize whitespace
      .trim();
  }

  formatDuration(duration) {
    // Convert ISO 8601 duration to MM:SS format
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    
    if (!match) return '';
    
    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    const seconds = parseInt(match[3]) || 0;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    } else {
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
  }

  getMockVideos(title, platform) {
    const mockChannels = [
      'NeetCode', 'Back To Back SWE', 'Abdul Bari', 'mycodeschool',
      'Tushar Roy - Coding Made Simple', 'GeeksforGeeks', 'LeetCode',
      'TechLead', 'Coding Interview Pro', 'Kevin Naughton Jr.'
    ];

    const mockDurations = ['8:45', '12:34', '15:22', '6:18', '20:11', '9:56'];

    // Generate contextual mock videos based on problem title
    const videos = [];
    const baseTitle = this.extractProblemName(title);

    for (let i = 0; i < 3; i++) {
      const channel = mockChannels[Math.floor(Math.random() * mockChannels.length)];
      const duration = mockDurations[Math.floor(Math.random() * mockDurations.length)];
      
      let videoTitle;
      if (i === 0) {
        videoTitle = `${baseTitle} - Complete Solution Walkthrough`;
      } else if (i === 1) {
        videoTitle = `${baseTitle} - Multiple Approaches Explained`;
      } else {
        videoTitle = `How to Solve ${baseTitle} | ${platform} Problem`;
      }

      videos.push({
        title: videoTitle,
        url: `https://www.youtube.com/watch?v=mock${i + 1}_${Date.now()}`,
        author: channel,
        duration: duration,
        thumbnail: `https://img.youtube.com/vi/mock${i + 1}/mqdefault.jpg`,
        publishedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        description: `Learn how to solve ${baseTitle} step by step with detailed explanation...`
      });
    }

    return videos;
  }

  extractProblemName(title) {
    // Extract a clean problem name from the title
    if (!title) return 'DSA Problem';
    
    // Remove common prefixes and clean up
    return title
      .replace(/^\d+\.\s*/, '') // Remove number prefix like "1. "
      .replace(/\s*-.*$/, '')   // Remove everything after first dash
      .replace(/[^\w\s]/g, '')  // Remove special characters
      .trim() || 'DSA Problem';
  }
}

module.exports = new VideoService();