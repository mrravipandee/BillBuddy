const OpenAI = require('openai');
const axios = require('axios');

class LLMService {
  constructor() {
    this.openai = null;
    this.provider = 'mock'; // Default to mock for development
    
    // Initialize OpenAI if API key is provided
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
      this.provider = 'openai';
      console.log('✅ OpenAI LLM service initialized');
    } else {
      console.log('⚠️  Using mock LLM service (set OPENAI_API_KEY for real API)');
    }
  }

  getProviderInfo() {
    return this.provider === 'openai' ? 'OpenAI GPT' : 'Mock Service';
  }

  async analyzeProblem(problemText, title = '', platform = '') {
    if (this.provider === 'mock') {
      return this.getMockAnalysis(problemText, title, platform);
    }

    try {
      const prompt = this.createAnalysisPrompt(problemText, title, platform);
      
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert DSA (Data Structures and Algorithms) tutor. Analyze coding problems and provide helpful summaries and hints. Always respond in valid JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      const responseText = completion.choices[0].message.content;
      return JSON.parse(responseText);

    } catch (error) {
      console.error('Error calling OpenAI API:', error);
      throw new Error(`LLM API error: ${error.message}`);
    }
  }

  async generateHints(problemText, title = '', platform = '') {
    if (this.provider === 'mock') {
      return this.getMockHints(problemText, title, platform);
    }

    try {
      const prompt = this.createHintsPrompt(problemText, title, platform);
      
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert DSA tutor. Provide strategic hints for coding problems without giving away the solution. Respond in valid JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      const responseText = completion.choices[0].message.content;
      return JSON.parse(responseText);

    } catch (error) {
      console.error('Error generating hints:', error);
      throw new Error(`Hints generation error: ${error.message}`);
    }
  }

  createAnalysisPrompt(problemText, title, platform) {
    return `
Analyze this ${platform} coding problem and provide a comprehensive response:

Title: ${title}
Problem: ${problemText}

Please provide a JSON response with exactly this structure:
{
  "summary": "A clear, concise summary of what the problem is asking for and the key insights needed to solve it (2-3 sentences)",
  "hints": [
    "Hint 1: Strategic hint about approach or data structure",
    "Hint 2: Hint about algorithm pattern or optimization"
  ]
}

Focus on:
- What data structures or algorithms are most relevant
- Key patterns or insights needed
- Time/space complexity considerations
- Common edge cases to consider

Keep hints strategic but not solution-revealing.
`;
  }

  createHintsPrompt(problemText, title, platform) {
    return `
Provide strategic hints for this ${platform} coding problem:

Title: ${title}
Problem: ${problemText}

Please provide a JSON response with exactly this structure:
{
  "hints": [
    "Strategic hint 1",
    "Strategic hint 2"
  ]
}

Guidelines:
- 2-3 hints maximum
- Focus on approach, not implementation details
- Suggest data structures or algorithm patterns
- Don't give away the solution
`;
  }

  getMockAnalysis(problemText, title, platform) {
    const hints = this.generateContextualHints(problemText, title, platform);
    
    return {
      summary: `This ${platform} problem involves ${this.identifyProblemType(problemText)}. The key insight is to ${this.suggestApproach(problemText)}. Consider the trade-offs between time and space complexity.`,
      hints: hints
    };
  }

  getMockHints(problemText, title, platform) {
    return {
      hints: this.generateContextualHints(problemText, title, platform)
    };
  }

  generateContextualHints(problemText, title, platform) {
    const hints = [];
    
    // Analyze problem text for keywords and patterns
    const lowerText = problemText.toLowerCase();
    
    if (lowerText.includes('array') || lowerText.includes('list')) {
      if (lowerText.includes('two') && lowerText.includes('sum')) {
        hints.push("Consider using a hash map to store complements for O(1) lookup time");
        hints.push("Think about what you need to find for each element to reach the target");
      } else if (lowerText.includes('sort') || lowerText.includes('order')) {
        hints.push("Consider whether sorting the array first would help simplify the problem");
        hints.push("Two pointers technique might be useful after sorting");
      } else {
        hints.push("Think about what data structure gives you the most efficient access pattern");
        hints.push("Consider if you need to track indices, values, or both");
      }
    }
    
    if (lowerText.includes('string')) {
      hints.push("Consider the sliding window technique for substring problems");
      hints.push("Hash maps can help track character frequencies efficiently");
    }
    
    if (lowerText.includes('tree') || lowerText.includes('binary')) {
      hints.push("Think about tree traversal patterns: DFS vs BFS");
      hints.push("Consider recursive vs iterative approaches");
    }
    
    if (lowerText.includes('graph')) {
      hints.push("Consider BFS for shortest path problems, DFS for connectivity");
      hints.push("Think about how to represent the graph: adjacency list vs matrix");
    }
    
    if (lowerText.includes('dynamic') || lowerText.includes('optimal') || lowerText.includes('maximum') || lowerText.includes('minimum')) {
      hints.push("This might be a dynamic programming problem - look for overlapping subproblems");
      hints.push("Consider if you can break this into smaller, similar problems");
    }
    
    // Default hints if no specific patterns found
    if (hints.length === 0) {
      hints.push("Start with the brute force approach, then think about optimizations");
      hints.push("Consider what data structure would give you the most efficient operations");
    }
    
    // Ensure we have exactly 2 hints
    return hints.slice(0, 2);
  }

  identifyProblemType(problemText) {
    const lowerText = problemText.toLowerCase();
    
    if (lowerText.includes('array') && (lowerText.includes('sum') || lowerText.includes('target'))) {
      return 'array manipulation and target finding';
    }
    if (lowerText.includes('string') && lowerText.includes('substring')) {
      return 'string processing and pattern matching';
    }
    if (lowerText.includes('tree') || lowerText.includes('binary')) {
      return 'tree traversal and manipulation';
    }
    if (lowerText.includes('graph')) {
      return 'graph algorithms and connectivity';
    }
    if (lowerText.includes('sort') || lowerText.includes('order')) {
      return 'sorting and ordering algorithms';
    }
    
    return 'algorithmic problem solving';
  }

  suggestApproach(problemText) {
    const lowerText = problemText.toLowerCase();
    
    if (lowerText.includes('hash') || lowerText.includes('map') || lowerText.includes('set')) {
      return 'use hash-based data structures for efficient lookups';
    }
    if (lowerText.includes('two') && lowerText.includes('pointer')) {
      return 'apply the two pointers technique';
    }
    if (lowerText.includes('dynamic')) {
      return 'break the problem into overlapping subproblems';
    }
    if (lowerText.includes('recursive')) {
      return 'think recursively about the problem structure';
    }
    
    return 'identify the optimal data structure and algorithm pattern';
  }
}

module.exports = new LLMService();