# 🧠 DSA Buddy - Smart Chrome Extension for Coding Problems

> AI-powered Chrome extension that provides intelligent hints, summaries, and video resources for Data Structures & Algorithms problems on LeetCode, GeeksforGeeks, and Codeforces.

![DSA Buddy Banner](https://img.shields.io/badge/DSA-Buddy-4F46E5?style=for-the-badge&logo=google-chrome&logoColor=white)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-FDD835?logo=google-chrome)

## 🌟 Features

### 🎯 **Smart Problem Detection**
- Automatically detects problems on LeetCode, GeeksforGeeks, and Codeforces
- Extracts problem title, description, and metadata
- Works with dynamic single-page applications

### 🧠 **AI-Powered Analysis**
- **Intelligent Summaries**: Get concise problem breakdowns
- **Strategic Hints**: Receive 2-3 contextual hints without spoilers
- **Pattern Recognition**: Identifies optimal data structures and algorithms

### 🎥 **Video Resources**
- Finds relevant coding tutorial videos
- Curated from popular channels (NeetCode, Back to Back SWE, etc.)
- Includes video metadata (duration, author, thumbnails)

### 💾 **Code Snippet Management**
- Save useful code snippets while solving
- Export your learning notes as JSON
- Track your problem-solving progress

### 🎨 **Modern UI**
- Beautiful Tailwind CSS interface
- Responsive design optimized for extension popup
- Dark/light theme support
- Intuitive user experience

## 🚀 Quick Start

### Prerequisites
- **Google Chrome** browser
- **Node.js** (v16+ recommended)
- **npm** or **yarn**

### 1. Clone the Repository
```bash
git clone https://github.com/mrravipandee/dsa-buddy.git
cd dsa-buddy
```

### 2. Setup Backend Server
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment (optional - works with mock data)
cp .env.example .env
# Edit .env and add your API keys if you have them

# Start the server
npm run dev
```

The backend server will start on `http://localhost:3003`

### 3. Load Chrome Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable **"Developer mode"** (toggle in top-right)
3. Click **"Load unpacked"**
4. Select the `dsa-buddy` folder (not the backend subfolder)
5. The extension should appear in your toolbar

### 4. Test the Extension
1. Visit a coding platform:
   - **LeetCode**: https://leetcode.com/problems/two-sum/
   - **GeeksforGeeks**: https://www.geeksforgeeks.org/find-a-pair-with-given-sum-in-an-array/
   - **Codeforces**: Any problem page
2. Click the DSA Buddy icon in your toolbar
3. Watch the magic happen! ✨

## 🏗️ Project Structure

```
dsa-buddy/
├── 📁 backend/                 # Node.js + Express API Server
│   ├── services/
│   │   ├── llmService.js      # AI/LLM integration
│   │   ├── videoService.js    # Video search service
│   │   └── cacheService.js    # Response caching
│   ├── server.js              # Main Express server
│   ├── package.json           # Backend dependencies
│   └── .env                   # Environment configuration
├── 📄 manifest.json           # Extension manifest
├── 📄 contentScript.js        # Problem detection script
├── 📄 popup.html             # Extension popup UI
├── 📄 popup.js               # Popup functionality
├── 📄 sidebar.html           # Sidebar interface
├── 📄 sidebar.js             # Sidebar functionality  
├── 📄 background.js          # Background service worker
├── 📄 styles.css             # Custom styles
├── 📁 assets/                # Icons and images
└── 📄 README.md              # This file
```

## ⚙️ How It Works

### 🔍 **Problem Detection Flow**
1. **Content Script** loads on supported platforms
2. **Auto-detects** problem text using platform-specific selectors
3. **Extracts** title, description, and metadata
4. **Stores** problem data in Chrome's local storage
5. **Notifies** background script of detection

### 🤖 **AI Analysis Pipeline**
1. **User opens popup** → Automatically triggers analysis
2. **Backend receives** problem data via POST /solve
3. **LLM processes** problem using contextual prompts
4. **Generates** summary, hints, and suggestions
5. **Returns** structured JSON response
6. **Frontend displays** results with beautiful UI

### 📺 **Video Discovery**
1. **Searches** YouTube using problem title + keywords
2. **Filters** for relevant coding tutorials
3. **Fetches** metadata (duration, thumbnails, authors)
4. **Displays** as clickable video cards

## 🛠️ Configuration

### Backend Environment Variables
```env
# Server Configuration
PORT=3003
NODE_ENV=development

# AI Services (Optional - works with mock data)
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GOOGLE_AI_API_KEY=your_google_ai_api_key_here

# Video Services (Optional - uses mock videos)
YOUTUBE_API_KEY=your_youtube_api_key_here

# Performance & Security
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CACHE_TTL=3600
ALLOWED_ORIGINS=chrome-extension://,http://localhost:3000
```

### Extension Configuration
The extension automatically works with the backend. Key settings in `popup.js`:

```javascript
this.apiConfig = {
  baseUrl: 'http://localhost:3003/solve',  // Backend URL
  timeout: 30000,                          // Request timeout
  retries: 2,                             // Retry attempts
  useMockData: false                      // Use real backend
};
```

## 🧪 Testing

### Manual Testing
1. **Start backend server**: `npm run dev` in backend folder
2. **Load extension** in Chrome developer mode
3. **Visit coding platforms** and verify detection
4. **Open popup** and test all features
5. **Check browser console** for debug information

### API Testing
```bash
# Test health endpoint
curl http://localhost:3003/health

# Test problem analysis
curl -X POST http://localhost:3003/solve \
  -H "Content-Type: application/json" \
  -d '{
    "problem": "Given an array, find two numbers that sum to target",
    "title": "Two Sum",
    "platform": "leetcode", 
    "action": "analyze"
  }'
```

### Expected Test Results
- ✅ Problem detection on all 3 platforms
- ✅ Popup loads with Tailwind styling
- ✅ Hints generate contextually
- ✅ Video recommendations appear
- ✅ Code snippets save successfully
- ✅ Export functionality works

## 🚀 Deployment

### Backend Deployment
Deploy to your preferred cloud platform:

**Heroku:**
```bash
# Install Heroku CLI, then:
heroku create dsa-buddy-api
git subtree push --prefix backend heroku main
heroku config:set OPENAI_API_KEY=your_key_here
```

**Railway/Render/Vercel:**
- Connect your GitHub repository
- Set build command: `cd backend && npm install`
- Set start command: `node server.js`
- Add environment variables

### Extension Deployment
1. **Update API URL** in `popup.js` to your deployed backend
2. **Test thoroughly** with production backend
3. **Create extension package**:
   ```bash
   # Zip the extension folder (exclude backend/ and .git/)
   zip -r dsa-buddy-extension.zip . -x "backend/*" ".git/*" "*.md"
   ```
4. **Submit to Chrome Web Store**:
   - Visit Chrome Developer Dashboard
   - Upload your zip file
   - Fill out store listing
   - Submit for review

## 🎯 Supported Platforms

| Platform | URL Pattern | Status |
|----------|-------------|---------|
| **LeetCode** | `*.leetcode.com/*` | ✅ Fully Supported |
| **GeeksforGeeks** | `*.geeksforgeeks.org/*` | ✅ Fully Supported |
| **Codeforces** | `*.codeforces.com/*` | ✅ Fully Supported |

## 🧠 AI Integration

### Mock Mode (Default)
- Works immediately without API keys
- Intelligent pattern recognition
- Context-aware hint generation
- Realistic mock responses

### Production Mode
- **OpenAI GPT-3.5-turbo** for real analysis
- **YouTube Data API v3** for video search
- **Advanced prompting** for DSA-specific insights
- **Cost-optimized** with smart caching

### Sample AI Response
```json
{
  "summary": "This LeetCode problem involves finding two numbers that sum to a target using hash maps for O(n) time complexity.",
  "hints": [
    "Consider using a hash map to store complements for O(1) lookup time",
    "Think about what you need to find for each element to reach the target"
  ],
  "videos": [
    {
      "title": "Two Sum - Complete Solution Walkthrough",
      "url": "https://youtube.com/watch?v=...",
      "author": "NeetCode",
      "duration": "12:34"
    }
  ]
}
```

## 📊 Performance Features

- **Smart Caching**: 1-hour TTL for API responses
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Retry Logic**: Automatic retry with exponential backoff
- **Timeout Protection**: 30-second timeout for all requests
- **Error Recovery**: Graceful fallbacks and user feedback

## 🔒 Privacy & Security

- **Local Storage**: Problem data stored locally in Chrome
- **CORS Protection**: Backend configured for extension origins only
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: All requests validated and sanitized
- **No Personal Data**: Extension doesn't collect personal information

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and test thoroughly
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to branch**: `git push origin feature/amazing-feature`
6. **Open a Pull Request**

### Development Guidelines
- Follow existing code style and patterns
- Add tests for new features
- Update documentation as needed
- Test on all supported platforms

## 🐛 Troubleshooting

### Common Issues

**Extension not loading:**
- Check Chrome Developer Mode is enabled
- Verify manifest.json is valid
- Look for errors in Chrome Extensions page

**Problem not detected:**
- Refresh the page and try again
- Check browser console for errors
- Verify you're on a supported platform

**API not responding:**
- Ensure backend server is running
- Check port configuration matches
- Verify CORS settings allow extension origin

**Hints not generating:**
- Check backend server logs
- Verify API endpoint is accessible
- Test with curl or Postman

### Debug Mode
Enable detailed logging by opening browser console and checking for DSA Buddy messages.

## 📈 Roadmap

### 🎯 Current Version (v1.0.0)
- ✅ Problem detection on 3 major platforms
- ✅ AI-powered hints and summaries  
- ✅ Video resource discovery
- ✅ Code snippet management
- ✅ Beautiful UI with Tailwind CSS

### 🚀 Upcoming Features (v1.1.0)
- 🔄 **More Platforms**: HackerRank, CodeChef, AtCoder
- 🎨 **Enhanced UI**: Dark mode, custom themes
- 📊 **Analytics**: Problem solving statistics
- 🔄 **Sync**: Cloud sync across devices
- 🤖 **Better AI**: GPT-4 integration, custom prompts

### 🌟 Future Vision (v2.0.0)
- 📝 **Solution Templates**: Code boilerplates
- 🎯 **Practice Plans**: Personalized study paths
- 👥 **Community**: Share and discover solutions
- 🏆 **Gamification**: Achievements and progress tracking

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for powerful language models
- **YouTube Data API** for video discovery
- **Chrome Extensions API** for browser integration
- **Tailwind CSS** for beautiful styling
- **Express.js** for robust backend framework
- **The coding community** for inspiration and feedback

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/mrravipandee/dsa-buddy/issues)
- **Discussions**: [GitHub Discussions](https://github.com/mrravipandee/dsa-buddy/discussions)
- **Email**: your.imravipanday@gmail.com
- **Twitter**: [@yourusername](https://twitter.com/mrravipandee)

## ⭐ Show Your Support

If you find DSA Buddy helpful, please consider:
- ⭐ **Starring** the repository
- 🐛 **Reporting bugs** or **suggesting features**
- 🤝 **Contributing** to the project
- 📢 **Sharing** with fellow developers
- ⭐ **Rating** on Chrome Web Store (once published)

---

<p align="center">
  <strong>Happy Coding with DSA Buddy! 🚀</strong>
</p>

<p align="center">
  Made with ❤️ by Ravi Pandey, for developers
</p>