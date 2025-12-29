// DSA Buddy Popup Script
console.log('DSA Buddy: Popup loaded');

class DSABuddyPopup {
  constructor() {
    this.currentProblem = null;
    this.apiConfig = {
      baseUrl: 'http://localhost:3003/solve',
      timeout: 30000, // 30 seconds
      retries: 2,
      useMockData: false // Set to true for frontend-only testing
    };
    this.cache = new Map(); // Cache API responses
    this.init();
  }

  async init() {
    await this.loadProblemData();
    this.setupEventListeners();
    this.updateUI();
    
    // Automatically fetch summary + hints if problem detected
    if (this.currentProblem && this.currentProblem.text) {
      await this.autoFetchProblemData();
    }
  }

  async loadProblemData() {
    try {
      const { currentProblem } = await chrome.storage.local.get("currentProblem");
      this.currentProblem = currentProblem;
      console.log('DSA Buddy: Loaded problem data', this.currentProblem);
    } catch (error) {
      console.error('DSA Buddy: Error loading problem data', error);
    }
  }

  setupEventListeners() {
    // Refresh button
    document.getElementById('refresh-btn').addEventListener('click', () => {
      this.refreshProblem();
    });

    // Generate hints button
    document.getElementById('generate-hints').addEventListener('click', () => {
      this.generateHints();
    });

    // Find videos button
    document.getElementById('find-videos').addEventListener('click', () => {
      this.findVideos();
    });

    // Save snippet button
    document.getElementById('save-snippet').addEventListener('click', () => {
      this.saveSnippet();
    });

    // View snippets button
    document.getElementById('view-snippets').addEventListener('click', () => {
      this.viewSnippets();
    });

    // Open sidebar button
    document.getElementById('open-sidebar').addEventListener('click', () => {
      this.openSidebar();
    });

    // Export notes button
    document.getElementById('export-notes').addEventListener('click', () => {
      this.exportNotes();
    });
  }

  async autoFetchProblemData() {
    console.log('DSA Buddy: Auto-fetching problem data');
    
    // Check cache first
    const cacheKey = `${this.currentProblem.platform}_${this.currentProblem.title}`;
    if (this.cache.has(cacheKey)) {
      console.log('DSA Buddy: Using cached data');
      const cachedData = this.cache.get(cacheKey);
      this.displayProblemData(cachedData);
      return;
    }

    // Show loading indicator
    this.showLoadingState();

    try {
      const data = await this.fetchFromAPI({
        problem: this.currentProblem.text,
        title: this.currentProblem.title,
        platform: this.currentProblem.platform,
        action: 'analyze' // Get summary, hints, and videos in one call
      });

      // Cache the response
      this.cache.set(cacheKey, data);
      
      // Display the data
      this.displayProblemData(data);
      
    } catch (error) {
      console.error('DSA Buddy: Error auto-fetching data', error);
      this.hideLoadingState();
    }
  }

  showLoadingState() {
    const statusContainer = document.getElementById('status-container');
    const loadingStatus = document.getElementById('loading-status');
    
    statusContainer.classList.remove('hidden');
    loadingStatus.classList.remove('hidden');
  }

  hideLoadingState() {
    const statusContainer = document.getElementById('status-container');
    const loadingStatus = document.getElementById('loading-status');
    
    statusContainer.classList.add('hidden');
    loadingStatus.classList.add('hidden');
  }

  displayProblemData(data) {
    this.hideLoadingState();
    
    // Update summary
    if (data.summary) {
      document.getElementById('problem-summary').innerHTML = `
        <div class="font-medium text-dsa-dark mb-2">AI Summary:</div>
        <div class="text-sm text-gray-700 leading-relaxed">${data.summary}</div>
      `;
    }

    // Display hints
    if (data.hints && data.hints.length > 0) {
      const hintsContainer = document.getElementById('hints');
      hintsContainer.innerHTML = data.hints
        .map((hint, i) => `
          <div class="p-3 bg-green-50 border border-green-200 rounded-lg">
            <div class="flex items-start">
              <span class="flex-shrink-0 w-6 h-6 bg-dsa-secondary text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">${i + 1}</span>
              <p class="text-green-800 text-sm">${hint}</p>
            </div>
          </div>
        `).join('');
    }

    // Display videos
    if (data.videos && data.videos.length > 0) {
      const videosContainer = document.getElementById('videos');
      videosContainer.innerHTML = data.videos
        .map(video => `
          <a href="${video.url}" target="_blank" class="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors group">
            <svg class="w-5 h-5 text-red-500 mr-3 group-hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 011.562.85l4.275 3.42a.75.75 0 001.125-.65V6.38a.75.75 0 00-1.125-.65l-4.275 3.42A2.5 2.5 0 0010.5 10H9z"></path>
            </svg>
            <div>
              <div class="font-medium text-red-800 text-sm">${video.title}</div>
              <div class="text-red-600 text-xs">${video.author || 'YouTube'} • ${video.duration || ''}</div>
            </div>
          </a>
        `).join('');
    }
  }

  updateUI() {
    const statusContainer = document.getElementById('status-container');
    const errorStatus = document.getElementById('error-status');
    const platformBadge = document.getElementById('platform-badge');

    if (!this.currentProblem) {
      // Show error state
      statusContainer.classList.remove('hidden');
      errorStatus.classList.remove('hidden');
      document.getElementById('problem-summary').innerHTML = 
        '<div class="text-gray-500 italic">No problem detected. Please visit LeetCode, GeeksforGeeks, or Codeforces!</div>';
      return;
    }

    // Hide error state
    statusContainer.classList.add('hidden');
    errorStatus.classList.add('hidden');

    // Update platform badge
    if (this.currentProblem.platform) {
      platformBadge.textContent = this.currentProblem.platform.toUpperCase();
      platformBadge.classList.remove('hidden');
    }

    // Update problem title and summary
    const problemTitle = document.getElementById('problem-title');
    const problemSummary = document.getElementById('problem-summary');

    if (this.currentProblem.title) {
      problemTitle.textContent = this.currentProblem.title;
      problemTitle.classList.remove('hidden');
    }

    if (this.currentProblem.text) {
      // Truncate long problem text for summary
      const truncatedText = this.currentProblem.text.length > 200 
        ? this.currentProblem.text.substring(0, 200) + '...' 
        : this.currentProblem.text;
      problemSummary.textContent = truncatedText;
    }
  }

  async refreshProblem() {
    console.log('DSA Buddy: Refreshing problem data');
    
    // Show loading state
    const refreshBtn = document.getElementById('refresh-btn');
    const originalHTML = refreshBtn.innerHTML;
    refreshBtn.innerHTML = '<div class="loading-spinner w-4 h-4"></div>';
    refreshBtn.disabled = true;

    try {
      // Get current tab and inject content script to re-detect problem
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (tab) {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['contentScript.js']
        });
        
        // Wait a bit for content script to run
        setTimeout(async () => {
          await this.loadProblemData();
          this.updateUI();
          
          // Restore button
          refreshBtn.innerHTML = originalHTML;
          refreshBtn.disabled = false;
        }, 2000);
      }
    } catch (error) {
      console.error('DSA Buddy: Error refreshing problem', error);
      refreshBtn.innerHTML = originalHTML;
      refreshBtn.disabled = false;
    }
  }

  async generateHints() {
    if (!this.currentProblem) {
      this.showNotification('Please detect a problem first!', 'error');
      return;
    }

    const hintsContainer = document.getElementById('hints');
    const generateBtn = document.getElementById('generate-hints');
    
    // Show loading state
    hintsContainer.innerHTML = '<div class="flex items-center"><div class="loading-spinner mr-2"></div>Generating hints...</div>';
    generateBtn.disabled = true;

    try {
      // Call backend API for hints
      const data = await this.fetchFromAPI({
        problem: this.currentProblem.text,
        title: this.currentProblem.title,
        platform: this.currentProblem.platform,
        action: 'hints'
      });
      
      if (data.hints && data.hints.length > 0) {
        hintsContainer.innerHTML = data.hints
          .map((hint, i) => `
            <div class="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div class="flex items-start">
                <span class="flex-shrink-0 w-6 h-6 bg-dsa-secondary text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">${i + 1}</span>
                <p class="text-green-800 text-sm">${hint}</p>
              </div>
            </div>
          `).join('');
      } else {
        hintsContainer.innerHTML = '<div class="text-gray-500 italic">No hints available for this problem.</div>';
      }

      // Update problem summary if available
      if (data.summary) {
        document.getElementById('problem-summary').textContent = data.summary;
      }

    } catch (error) {
      console.error('DSA Buddy: Error generating hints', error);
      hintsContainer.innerHTML = `
        <div class="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-red-800 text-sm">⚠️ Unable to generate hints. Please check your internet connection or try again later.</p>
        </div>
      `;
    }

    generateBtn.disabled = false;
  }

  async findVideos() {
    if (!this.currentProblem) {
      this.showNotification('Please detect a problem first!', 'error');
      return;
    }

    const videosContainer = document.getElementById('videos');
    const findBtn = document.getElementById('find-videos');
    
    // Show loading state
    videosContainer.innerHTML = '<div class="flex items-center"><div class="loading-spinner mr-2"></div>Finding videos...</div>';
    findBtn.disabled = true;

    try {
      // Call backend API for videos
      const data = await this.fetchFromAPI({
        problem: this.currentProblem.text,
        title: this.currentProblem.title,
        platform: this.currentProblem.platform,
        action: 'videos'
      });
      
      if (data.videos && data.videos.length > 0) {
        videosContainer.innerHTML = data.videos
          .map(video => `
            <a href="${video.url}" target="_blank" class="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors group">
              <svg class="w-5 h-5 text-red-500 mr-3 group-hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 011.562.85l4.275 3.42a.75.75 0 001.125-.65V6.38a.75.75 0 00-1.125-.65l-4.275 3.42A2.5 2.5 0 0010.5 10H9z"></path>
              </svg>
              <div>
                <div class="font-medium text-red-800 text-sm">${video.title}</div>
                <div class="text-red-600 text-xs">${video.author || 'YouTube'}</div>
              </div>
            </a>
          `).join('');
      } else {
        videosContainer.innerHTML = '<div class="text-gray-500 italic">No videos found for this problem.</div>';
      }

    } catch (error) {
      console.error('DSA Buddy: Error finding videos', error);
      videosContainer.innerHTML = `
        <div class="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-red-800 text-sm">⚠️ Unable to find videos. Please try again later.</p>
        </div>
      `;
    }

    findBtn.disabled = false;
  }

  async saveSnippet() {
    // Get current tab to extract code from page
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (tab) {
        // Inject script to get selected text or code from editor
        const results = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          function: () => {
            // Try to get selected text
            const selection = window.getSelection().toString();
            if (selection) return selection;
            
            // Try to get code from common editor selectors
            const codeSelectors = [
              'textarea[data-mode]', // CodeMirror
              '.monaco-editor textarea', // Monaco Editor  
              '.CodeMirror-code',
              '.ace_text-input',
              'textarea.ace_text-input'
            ];
            
            for (const selector of codeSelectors) {
              const element = document.querySelector(selector);
              if (element && element.value) {
                return element.value;
              }
            }
            
            return null;
          }
        });

        const code = results[0]?.result;
        if (code) {
          const snippet = {
            code: code,
            problem: this.currentProblem?.title || 'Unknown Problem',
            timestamp: Date.now(),
            platform: this.currentProblem?.platform || 'Unknown'
          };

          // Save to storage
          const { snippets = [] } = await chrome.storage.local.get('snippets');
          snippets.unshift(snippet); // Add to beginning
          await chrome.storage.local.set({ snippets: snippets.slice(0, 50) }); // Keep only 50 most recent

          this.showNotification('Code snippet saved!', 'success');
        } else {
          this.showNotification('No code found to save. Try selecting some code first!', 'warning');
        }
      }
    } catch (error) {
      console.error('DSA Buddy: Error saving snippet', error);
      this.showNotification('Error saving snippet', 'error');
    }
  }

  async viewSnippets() {
    try {
      const { snippets = [] } = await chrome.storage.local.get('snippets');
      
      if (snippets.length === 0) {
        this.showNotification('No saved snippets yet!', 'info');
        return;
      }

      // Create snippets popup/modal here
      // For MVP, just show count
      this.showNotification(`You have ${snippets.length} saved snippets!`, 'info');
      
    } catch (error) {
      console.error('DSA Buddy: Error loading snippets', error);
    }
  }

  async openSidebar() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (tab) {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          function: () => {
            // Check if sidebar already exists
            let sidebar = document.getElementById('dsa-buddy-sidebar');
            if (sidebar) {
              sidebar.style.display = sidebar.style.display === 'none' ? 'block' : 'none';
              return;
            }

            // Create sidebar
            sidebar = document.createElement('iframe');
            sidebar.id = 'dsa-buddy-sidebar';
            sidebar.src = chrome.runtime.getURL('sidebar.html');
            sidebar.style.cssText = `
              position: fixed;
              top: 0;
              right: 0;
              width: 300px;
              height: 100vh;
              border: none;
              z-index: 10000;
              background: white;
              box-shadow: -2px 0 10px rgba(0,0,0,0.1);
            `;
            document.body.appendChild(sidebar);
          }
        });
      }
    } catch (error) {
      console.error('DSA Buddy: Error opening sidebar', error);
    }
  }

  async exportNotes() {
    try {
      const { snippets = [], currentProblem } = await chrome.storage.local.get(['snippets', 'currentProblem']);
      
      const exportData = {
        problem: currentProblem,
        snippets: snippets,
        exportDate: new Date().toISOString()
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `dsa-buddy-notes-${Date.now()}.json`;
      a.click();
      
      URL.revokeObjectURL(url);
      this.showNotification('Notes exported successfully!', 'success');
      
    } catch (error) {
      console.error('DSA Buddy: Error exporting notes', error);
      this.showNotification('Error exporting notes', 'error');
    }
  }

  async fetchFromAPI(payload, retryCount = 0) {
    // Mock data for development/testing
    if (this.apiConfig.useMockData) {
      console.log('DSA Buddy: Using mock data for development');
      await this.delay(1000); // Simulate API delay
      
      return this.getMockResponse(payload);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.apiConfig.timeout);

    try {
      console.log('DSA Buddy: API Request', { action: payload.action, retry: retryCount });
      
      const response = await fetch(this.apiConfig.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'DSA-Buddy-Extension/1.0'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('DSA Buddy: API Response received', { action: payload.action, hasData: !!data });
      
      return data;

    } catch (error) {
      clearTimeout(timeoutId);
      
      // Handle specific error types
      if (error.name === 'AbortError') {
        throw new Error('Request timeout - API took too long to respond');
      }
      
      // Retry logic for network errors
      if (retryCount < this.apiConfig.retries && 
          (error.message.includes('fetch') || error.message.includes('network'))) {
        console.log(`DSA Buddy: Retrying API call (${retryCount + 1}/${this.apiConfig.retries})`);
        await this.delay(1000 * (retryCount + 1)); // Exponential backoff
        return this.fetchFromAPI(payload, retryCount + 1);
      }

      throw error;
    }
  }

  getMockResponse(payload) {
    const mockResponses = {
      analyze: {
        summary: `This is a classic ${payload.platform} problem that can be solved using multiple approaches. The key insight is to identify the optimal data structure and algorithm pattern.`,
        hints: [
          "Consider what data structure would give you the most efficient lookup time",
          "Think about whether you need to sort the input or if there's a way to solve it in one pass",
          "Look for patterns - can this be solved with two pointers, sliding window, or hash map?",
          "Consider the edge cases: empty input, single element, duplicates"
        ],
        videos: [
          {
            title: `${payload.title} - Complete Solution Walkthrough`,
            url: `https://youtube.com/watch?v=example1`,
            author: "NeetCode",
            duration: "12:34"
          },
          {
            title: `${payload.title} - Multiple Approaches Explained`,
            url: `https://youtube.com/watch?v=example2`, 
            author: "Back To Back SWE",
            duration: "18:45"
          }
        ]
      },
      hints: {
        hints: [
          "Start by understanding what the problem is really asking for",
          "Think about the brute force approach first, then optimize",
          "Consider using a hash map for O(1) lookups",
          "Can you solve this with a single pass through the data?"
        ]
      },
      videos: {
        videos: [
          {
            title: `${payload.title} Solution Tutorial`,
            url: `https://youtube.com/watch?v=mock1`,
            author: "Coding Interview Pro",
            duration: "15:22"
          },
          {
            title: `${payload.title} - Step by Step`,
            url: `https://youtube.com/watch?v=mock2`,
            author: "TechLead",
            duration: "20:11"
          }
        ]
      }
    };

    return mockResponses[payload.action] || mockResponses.analyze;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  showNotification(message, type = 'info') {
    // Simple notification system - could be enhanced
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-3 rounded-lg text-white text-sm z-50 ${
      type === 'success' ? 'bg-green-500' :
      type === 'error' ? 'bg-red-500' :
      type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

// Initialize popup when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new DSABuddyPopup();
});
