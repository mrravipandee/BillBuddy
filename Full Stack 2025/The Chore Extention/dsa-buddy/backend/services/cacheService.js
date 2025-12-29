class CacheService {
  constructor() {
    this.cache = new Map();
    this.ttl = parseInt(process.env.CACHE_TTL) || 3600; // 1 hour default
    console.log(`📦 Cache service initialized with TTL: ${this.ttl}s`);
  }

  generateKey(problem, title, platform, action) {
    // Create a hash-like key from the inputs
    const baseString = `${problem}_${title}_${platform}_${action}`;
    return this.simpleHash(baseString);
  }

  simpleHash(str) {
    let hash = 0;
    if (str.length === 0) return hash;
    
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    
    return Math.abs(hash).toString(36);
  }

  set(key, data) {
    const entry = {
      data: data,
      timestamp: Date.now(),
      expires: Date.now() + (this.ttl * 1000)
    };
    
    this.cache.set(key, entry);
    console.log(`📝 Cached response for key: ${key}`);
    
    // Clean up expired entries periodically
    if (this.cache.size % 10 === 0) {
      this.cleanup();
    }
  }

  get(key) {
    const entry = this.cache.get(key);
    
    if (!entry) {
      return null;
    }
    
    // Check if expired
    if (Date.now() > entry.expires) {
      this.cache.delete(key);
      console.log(`🗑️  Expired cache entry removed: ${key}`);
      return null;
    }
    
    console.log(`✅ Cache hit for key: ${key}`);
    return entry.data;
  }

  cleanup() {
    const now = Date.now();
    let removedCount = 0;
    
    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expires) {
        this.cache.delete(key);
        removedCount++;
      }
    }
    
    if (removedCount > 0) {
      console.log(`🧹 Cleaned up ${removedCount} expired cache entries`);
    }
  }

  getStats() {
    const now = Date.now();
    let activeEntries = 0;
    let expiredEntries = 0;
    
    for (const entry of this.cache.values()) {
      if (now > entry.expires) {
        expiredEntries++;
      } else {
        activeEntries++;
      }
    }
    
    return {
      total: this.cache.size,
      active: activeEntries,
      expired: expiredEntries,
      ttl: this.ttl
    };
  }

  clear() {
    const size = this.cache.size;
    this.cache.clear();
    console.log(`🗑️  Cleared ${size} cache entries`);
  }
}

module.exports = new CacheService();