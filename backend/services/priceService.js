const axios = require('axios');
const logger = require('../utils/logger');

class PriceService {
  constructor() {
    // data.gov.in free API — register at https://data.gov.in to get your own key
    // The demo key below works for testing; set DATA_GOV_API_KEY in .env for production
    this.apiKey = process.env.DATA_GOV_API_KEY || '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b';
    this.baseUrl = 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070';
  }

  /**
   * Get current mandi prices for a commodity from data.gov.in (free API)
   */
  async getMandiPrices(commodity, state, district) {
    try {
      // Use mock data only if API key is explicitly disabled
      if (process.env.DATA_GOV_API_KEY === 'disabled') {
        return this.getMockPrices(commodity, state, district);
      }

      const response = await axios.get(this.baseUrl, {
        params: {
          'api-key': this.apiKey,
          format: 'json',
          filters: {
            commodity: commodity,
            state: state,
            district: district
          },
          limit: 10
        }
      });

      const prices = this.processPriceData(response.data.records);

      return {
        success: true,
        data: prices
      };

    } catch (error) {
      logger.error(`Price API error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to fetch price data'
      };
    }
  }

  /**
   * Get mock prices for development
   */
  getMockPrices(commodity, state, district) {
    const basePrice = {
      'Rice': 2000,
      'Wheat': 1800,
      'Cotton': 5500,
      'Sugarcane': 280,
      'Maize': 1600,
      'Soybean': 3800,
      'Potato': 800,
      'Onion': 1200,
      'Tomato': 1500
    };

    const price = basePrice[commodity] || 2000;
    const variation = Math.random() * 200 - 100; // ±100 variation

    return {
      success: true,
      data: {
        commodity,
        state,
        district,
        currentPrice: Math.round(price + variation),
        minPrice: Math.round(price - 200),
        maxPrice: Math.round(price + 300),
        modalPrice: Math.round(price),
        unit: 'per quintal',
        date: new Date().toISOString().split('T')[0],
        trend: Math.random() > 0.5 ? 'up' : 'down',
        changePercent: (Math.random() * 10 - 5).toFixed(2),
        markets: [
          {
            name: `${district} Mandi`,
            price: Math.round(price + variation),
            date: new Date().toISOString().split('T')[0]
          },
          {
            name: `${state} Central Market`,
            price: Math.round(price + variation + 50),
            date: new Date().toISOString().split('T')[0]
          }
        ]
      }
    };
  }

  /**
   * Process price data from API
   */
  processPriceData(records) {
    if (!records || records.length === 0) {
      return null;
    }

    // Calculate average, min, max prices
    const prices = records.map(r => parseFloat(r.modal_price || r.price));
    
    return {
      currentPrice: Math.round(prices[0]),
      minPrice: Math.round(Math.min(...prices)),
      maxPrice: Math.round(Math.max(...prices)),
      modalPrice: Math.round(prices.reduce((a, b) => a + b) / prices.length),
      markets: records.slice(0, 5).map(r => ({
        name: r.market,
        price: parseFloat(r.modal_price || r.price),
        date: r.arrival_date
      }))
    };
  }

  /**
   * Get price trends for last 30 days
   */
  async getPriceTrends(commodity, state) {
    try {
      if (process.env.DATA_GOV_API_KEY === 'disabled') {
        return this.getMockTrends(commodity);
      }

      // Fetch historical data from API
      const response = await axios.get(this.baseUrl, {
        params: {
          'api-key': this.apiKey,
          format: 'json',
          filters: {
            commodity: commodity,
            state: state
          },
          limit: 30
        }
      });

      const trends = this.processTrendData(response.data.records);

      return {
        success: true,
        data: trends
      };

    } catch (error) {
      logger.error(`Price trends error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to fetch trend data'
      };
    }
  }

  /**
   * Get mock trends for development
   */
  getMockTrends(commodity) {
    const basePrice = 2000;
    const trends = [];
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const variation = Math.sin(i / 5) * 200 + Math.random() * 100;
      
      trends.push({
        date: date.toISOString().split('T')[0],
        price: Math.round(basePrice + variation)
      });
    }

    return {
      success: true,
      data: {
        commodity,
        trends,
        avgPrice: Math.round(trends.reduce((sum, t) => sum + t.price, 0) / trends.length),
        highestPrice: Math.max(...trends.map(t => t.price)),
        lowestPrice: Math.min(...trends.map(t => t.price))
      }
    };
  }

  /**
   * Process trend data from API
   */
  processTrendData(records) {
    return records.map(r => ({
      date: r.arrival_date,
      price: parseFloat(r.modal_price || r.price)
    })).sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  /**
   * Get price comparison across markets
   */
  async compareMarkets(commodity, state) {
    try {
      if (process.env.DATA_GOV_API_KEY === 'disabled') {
        return this.getMockComparison(commodity, state);
      }

      const response = await axios.get(this.baseUrl, {
        params: {
          'api-key': this.apiKey,
          format: 'json',
          filters: {
            commodity: commodity,
            state: state
          },
          limit: 20
        }
      });

      const comparison = this.processComparisonData(response.data.records);

      return {
        success: true,
        data: comparison
      };

    } catch (error) {
      logger.error(`Market comparison error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to fetch comparison data'
      };
    }
  }

  /**
   * Get mock market comparison
   */
  getMockComparison(commodity, state) {
    const markets = [
      'Mumbai', 'Pune', 'Nashik', 'Nagpur', 'Aurangabad',
      'Solapur', 'Kolhapur', 'Ahmednagar', 'Jalgaon', 'Sangli'
    ];

    const basePrice = 2000;
    
    const comparison = markets.map(market => ({
      market,
      price: Math.round(basePrice + Math.random() * 400 - 200),
      date: new Date().toISOString().split('T')[0]
    })).sort((a, b) => b.price - a.price);

    return {
      success: true,
      data: {
        commodity,
        state,
        markets: comparison,
        bestMarket: comparison[0],
        avgPrice: Math.round(comparison.reduce((sum, m) => sum + m.price, 0) / comparison.length)
      }
    };
  }

  /**
   * Process comparison data
   */
  processComparisonData(records) {
    return records.map(r => ({
      market: r.market,
      price: parseFloat(r.modal_price || r.price),
      date: r.arrival_date
    })).sort((a, b) => b.price - a.price);
  }

  /**
   * Get MSP (Minimum Support Price) information
   */
  getMSP(commodity, year = new Date().getFullYear()) {
    // MSP data for major crops (2024-25)
    const mspData = {
      'Rice': { price: 2183, unit: 'per quintal', season: 'Kharif' },
      'Wheat': { price: 2275, unit: 'per quintal', season: 'Rabi' },
      'Cotton': { price: 6620, unit: 'per quintal', season: 'Kharif' },
      'Sugarcane': { price: 315, unit: 'per quintal', season: 'All Year' },
      'Maize': { price: 2090, unit: 'per quintal', season: 'Kharif' },
      'Soybean': { price: 4600, unit: 'per quintal', season: 'Kharif' },
      'Groundnut': { price: 6377, unit: 'per quintal', season: 'Kharif' },
      'Sunflower': { price: 6760, unit: 'per quintal', season: 'Kharif' }
    };

    const msp = mspData[commodity];

    if (!msp) {
      return {
        success: false,
        message: 'MSP not available for this commodity'
      };
    }

    return {
      success: true,
      data: {
        commodity,
        msp: msp.price,
        unit: msp.unit,
        season: msp.season,
        year: `${year}-${year + 1}`,
        note: 'Minimum Support Price announced by Government of India'
      }
    };
  }

  /**
   * Get selling recommendations
   */
  async getSellingRecommendation(commodity, currentPrice, state) {
    try {
      const msp = this.getMSP(commodity);
      const trends = await this.getPriceTrends(commodity, state);

      if (!trends.success) {
        return {
          success: false,
          message: 'Unable to generate recommendation'
        };
      }

      const avgPrice = trends.data.avgPrice;
      const recommendation = {
        action: '',
        reason: '',
        confidence: 0
      };

      // Decision logic
      if (currentPrice > avgPrice * 1.1) {
        recommendation.action = 'SELL NOW';
        recommendation.reason = 'Current price is 10% above average. Good time to sell.';
        recommendation.confidence = 85;
      } else if (currentPrice < avgPrice * 0.9) {
        recommendation.action = 'HOLD';
        recommendation.reason = 'Current price is below average. Consider waiting for better rates.';
        recommendation.confidence = 75;
      } else if (msp.success && currentPrice < msp.data.msp) {
        recommendation.action = 'SELL AT MSP';
        recommendation.reason = `Current market price is below MSP (₹${msp.data.msp}). Sell at government procurement centers.`;
        recommendation.confidence = 90;
      } else {
        recommendation.action = 'MONITOR';
        recommendation.reason = 'Price is near average. Monitor for next few days.';
        recommendation.confidence = 60;
      }

      return {
        success: true,
        data: {
          commodity,
          currentPrice,
          avgPrice,
          msp: msp.success ? msp.data.msp : null,
          recommendation
        }
      };

    } catch (error) {
      logger.error(`Recommendation error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to generate recommendation'
      };
    }
  }
}

module.exports = new PriceService();

// Made with Bob
