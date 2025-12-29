// DSA Buddy Content Script - Problem Statement Detection
console.log('DSA Buddy: Content script loaded');

// Platform detection and problem extraction
class ProblemDetector {
  constructor() {
    this.platform = this.detectPlatform();
    this.init();
  }

  detectPlatform() {
    const hostname = window.location.hostname;
    if (hostname.includes('leetcode.com')) return 'leetcode';
    if (hostname.includes('geeksforgeeks.org')) return 'geeksforgeeks';
    if (hostname.includes('codeforces.com')) return 'codeforces';
    return 'unknown';
  }

  init() {
    // Wait for page to load completely
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.extractProblem());
    } else {
      this.extractProblem();
    }

    // Also listen for dynamic content changes
    setTimeout(() => this.extractProblem(), 2000);
  }

  getPlatformSelectors() {
    const selectors = {
      leetcode: [
        '[data-track-load="description_content"]',
        '.question-content',
        '.description-content',
        '[class*="question-content"]',
        '[class*="description"]',
        '.elfjS' // LeetCode's dynamic class
      ],
      geeksforgeeks: [
        '.problems_problem_content__Xm_eO',
        '.problem-statement',
        '.problem_statement',
        '[class*="problem-content"]',
        '[class*="problem_content"]',
        '.text'
      ],
      codeforces: [
        '.problem-statement',
        '.problem-text',
        '[class*="problem-statement"]',
        '.title + div',
        '.header + .time-limit + .memory-limit + div'
      ]
    };

    return selectors[this.platform] || [];
  }

  extractProblem() {
    try {
      const selectors = this.getPlatformSelectors();
      let problemElement = null;
      let problemText = '';
      let problemTitle = '';

      // Try each selector until we find the problem content
      for (const selector of selectors) {
        problemElement = document.querySelector(selector);
        if (problemElement && problemElement.innerText.trim().length > 50) {
          problemText = problemElement.innerText.trim();
          break;
        }
      }

      // Extract problem title based on platform
      problemTitle = this.extractTitle();

      // If we found problem content, store it
      if (problemText) {
        const problemData = {
          platform: this.platform,
          title: problemTitle,
          text: problemText,
          url: window.location.href,
          timestamp: Date.now()
        };

        // Store in chrome storage
        chrome.storage.local.set({ 
          currentProblem: problemData,
          [`problem_${this.platform}_${Date.now()}`]: problemData
        }, () => {
          console.log('DSA Buddy: Problem stored successfully', {
            platform: this.platform,
            title: problemTitle,
            textLength: problemText.length
          });
        });

        // Notify background script
        chrome.runtime.sendMessage({
          type: 'PROBLEM_DETECTED',
          data: problemData
        }).catch(err => console.log('DSA Buddy: Background script not available'));

      } else {
        console.log('DSA Buddy: No problem content found on', this.platform);
      }
    } catch (error) {
      console.error('DSA Buddy: Error extracting problem:', error);
    }
  }

  extractTitle() {
    let title = '';
    
    try {
      switch (this.platform) {
        case 'leetcode':
          const leetcodeTitle = document.querySelector('[data-cy="question-title"]') ||
                              document.querySelector('.css-v3d350') ||
                              document.querySelector('h1') ||
                              document.querySelector('[class*="title"]');
          title = leetcodeTitle?.innerText?.trim() || '';
          break;

        case 'geeksforgeeks':
          const gfgTitle = document.querySelector('.problems_header_content__Y_HBn h1') ||
                          document.querySelector('h1') ||
                          document.querySelector('[class*="problem"] h1');
          title = gfgTitle?.innerText?.trim() || '';
          break;

        case 'codeforces':
          const cfTitle = document.querySelector('.problem-statement .title') ||
                         document.querySelector('.header .title') ||
                         document.querySelector('h1');
          title = cfTitle?.innerText?.trim() || '';
          break;
      }
    } catch (error) {
      console.error('DSA Buddy: Error extracting title:', error);
    }

    return title || 'Unknown Problem';
  }
}

// Initialize the problem detector
const problemDetector = new ProblemDetector();

// Listen for navigation changes (for single-page apps)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    console.log('DSA Buddy: URL changed, re-detecting problem');
    setTimeout(() => problemDetector.extractProblem(), 1000);
  }
}).observe(document, { subtree: true, childList: true });
