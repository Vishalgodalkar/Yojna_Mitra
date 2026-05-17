const Scheme = require('../models/Scheme');
const logger = require('../utils/logger');

class RecommendationService {
  /**
   * Get personalized scheme recommendations for a farmer
   */
  async getRecommendations(user, limit = 10) {
    try {
      // Build query based on user profile
      const query = this.buildRecommendationQuery(user);
      
      // Get matching schemes
      let schemes = await Scheme.find(query)
        .sort({ priority: -1, viewCount: -1 })
        .limit(limit * 2); // Get more for scoring

      // Score and rank schemes
      const scoredSchemes = schemes.map(scheme => ({
        scheme,
        score: this.calculateRelevanceScore(user, scheme),
        reasons: this.getMatchReasons(user, scheme)
      }));

      // Sort by score and return top results
      const recommendations = scoredSchemes
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

      return {
        success: true,
        data: recommendations.map(r => ({
          ...r.scheme.toObject(),
          relevanceScore: r.score,
          matchReasons: r.reasons
        }))
      };

    } catch (error) {
      logger.error(`Recommendation error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to generate recommendations'
      };
    }
  }

  /**
   * Build MongoDB query for scheme matching
   */
  buildRecommendationQuery(user) {
    const query = { isActive: true };
    const orConditions = [];

    // State matching
    if (user.state) {
      orConditions.push(
        { state: 'All' },
        { state: user.state }
      );
    }

    // Crop type matching
    if (user.cropType) {
      orConditions.push(
        { cropType: 'All' },
        { cropType: user.cropType }
      );
    }

    // Category matching
    if (user.category) {
      orConditions.push(
        { category: 'All' },
        { eligibility: { $in: [user.category] } }
      );
    }

    if (orConditions.length > 0) {
      query.$or = orConditions;
    }

    return query;
  }

  /**
   * Calculate relevance score for a scheme
   */
  calculateRelevanceScore(user, scheme) {
    let score = 0;

    // Perfect state match (30 points)
    if (scheme.state === user.state) {
      score += 30;
    } else if (scheme.state === 'All') {
      score += 15;
    }

    // Perfect crop match (25 points)
    if (scheme.cropType === user.cropType) {
      score += 25;
    } else if (scheme.cropType === 'All') {
      score += 10;
    }

    // Category match (20 points)
    if (scheme.eligibility && scheme.eligibility.includes(user.category)) {
      score += 20;
    }

    // Land eligibility (15 points)
    if (!scheme.maxLand || user.land <= scheme.maxLand) {
      score += 15;
    } else {
      score -= 10; // Penalty for not eligible
    }

    // Income eligibility (15 points)
    if (!scheme.maxIncome || user.income <= scheme.maxIncome) {
      score += 15;
    } else {
      score -= 10; // Penalty for not eligible
    }

    // Age eligibility (10 points)
    if (user.age) {
      if ((!scheme.minAge || user.age >= scheme.minAge) &&
          (!scheme.maxAge || user.age <= scheme.maxAge)) {
        score += 10;
      }
    }

    // Document readiness (10 points)
    if (scheme.documents && scheme.documents.length > 0) {
      const userDocs = [user.bank, user.aadhaar, user.landRecord].filter(Boolean).length;
      const docScore = (userDocs / 3) * 10;
      score += docScore;
    }

    // Popularity bonus (5 points max)
    if (scheme.viewCount > 100) {
      score += Math.min(5, scheme.viewCount / 1000);
    }

    // Success rate bonus (5 points max)
    if (scheme.successRate > 0) {
      score += (scheme.successRate / 100) * 5;
    }

    // Benefit amount bonus (5 points max)
    if (scheme.benefitAmount) {
      score += Math.min(5, scheme.benefitAmount / 10000);
    }

    return Math.round(score);
  }

  /**
   * Get reasons why scheme matches user
   */
  getMatchReasons(user, scheme) {
    const reasons = [];

    // State match
    if (scheme.state === user.state) {
      reasons.push(`Available in ${user.state}`);
    } else if (scheme.state === 'All') {
      reasons.push('Available nationwide');
    }

    // Crop match
    if (scheme.cropType === user.cropType) {
      reasons.push(`Designed for ${user.cropType} farmers`);
    }

    // Category match
    if (scheme.eligibility && scheme.eligibility.includes(user.category)) {
      reasons.push(`Eligible for ${user.category} category`);
    }

    // Land eligibility
    if (scheme.maxLand && user.land <= scheme.maxLand) {
      reasons.push(`Suitable for ${user.land} acres land`);
    }

    // Income eligibility
    if (scheme.maxIncome && user.income <= scheme.maxIncome) {
      reasons.push('Income criteria met');
    }

    // High success rate
    if (scheme.successRate > 70) {
      reasons.push(`${scheme.successRate}% approval rate`);
    }

    // Benefit amount
    if (scheme.benefitAmount) {
      reasons.push(`Benefit: ₹${scheme.benefitAmount.toLocaleString('en-IN')}`);
    }

    // Popular scheme
    if (scheme.viewCount > 500) {
      reasons.push('Popular among farmers');
    }

    return reasons.slice(0, 4); // Return top 4 reasons
  }

  /**
   * Get seasonal recommendations
   */
  async getSeasonalRecommendations(user) {
    try {
      const currentMonth = new Date().getMonth() + 1;
      let season;

      // Determine current season
      if (currentMonth >= 6 && currentMonth <= 9) {
        season = 'Kharif'; // Monsoon season
      } else if (currentMonth >= 10 || currentMonth <= 3) {
        season = 'Rabi'; // Winter season
      } else {
        season = 'Zaid'; // Summer season
      }

      const schemes = await Scheme.find({
        isActive: true,
        $and: [
          { $or: [{ season: season }, { season: 'All Year' }] },
          { $or: [{ state: 'All' }, { state: user.state }] }
        ]
      }).limit(5);

      return {
        success: true,
        season,
        data: schemes
      };

    } catch (error) {
      logger.error(`Seasonal recommendations error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to get seasonal recommendations'
      };
    }
  }

  /**
   * Get trending schemes
   */
  async getTrendingSchemes(limit = 10) {
    try {
      const schemes = await Scheme.find({ isActive: true })
        .sort({ viewCount: -1, applicationCount: -1 })
        .limit(limit);

      return {
        success: true,
        data: schemes
      };

    } catch (error) {
      logger.error(`Trending schemes error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to get trending schemes'
      };
    }
  }

  /**
   * Get high-value schemes (highest benefits)
   */
  async getHighValueSchemes(user, limit = 5) {
    try {
      const query = {
        isActive: true,
        benefitAmount: { $exists: true, $gt: 0 }
      };

      if (user.state) {
        query.$or = [
          { state: 'All' },
          { state: user.state }
        ];
      }

      const schemes = await Scheme.find(query)
        .sort({ benefitAmount: -1 })
        .limit(limit);

      return {
        success: true,
        data: schemes
      };

    } catch (error) {
      logger.error(`High value schemes error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to get high value schemes'
      };
    }
  }

  /**
   * Get easy-to-apply schemes (minimal documents)
   */
  async getEasySchemes(user, limit = 5) {
    try {
      const schemes = await Scheme.find({
        isActive: true,
        $or: [
          { state: 'All' },
          { state: user.state }
        ]
      });

      // Filter schemes with fewer document requirements
      const easySchemes = schemes
        .filter(s => !s.documents || s.documents.length <= 3)
        .sort((a, b) => {
          const aDocCount = a.documents ? a.documents.length : 0;
          const bDocCount = b.documents ? b.documents.length : 0;
          return aDocCount - bDocCount;
        })
        .slice(0, limit);

      return {
        success: true,
        data: easySchemes
      };

    } catch (error) {
      logger.error(`Easy schemes error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to get easy schemes'
      };
    }
  }

  /**
   * Get schemes similar to a given scheme
   */
  async getSimilarSchemes(schemeId, limit = 5) {
    try {
      const scheme = await Scheme.findById(schemeId);
      
      if (!scheme) {
        return {
          success: false,
          message: 'Scheme not found'
        };
      }

      const similarSchemes = await Scheme.find({
        _id: { $ne: schemeId },
        isActive: true,
        $or: [
          { category: scheme.category },
          { cropType: scheme.cropType },
          { state: scheme.state }
        ]
      }).limit(limit);

      return {
        success: true,
        data: similarSchemes
      };

    } catch (error) {
      logger.error(`Similar schemes error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to get similar schemes'
      };
    }
  }

  /**
   * Get personalized dashboard data
   */
  async getDashboardRecommendations(user) {
    try {
      const [
        personalizedSchemes,
        seasonalSchemes,
        trendingSchemes,
        highValueSchemes
      ] = await Promise.all([
        this.getRecommendations(user, 5),
        this.getSeasonalRecommendations(user),
        this.getTrendingSchemes(5),
        this.getHighValueSchemes(user, 3)
      ]);

      return {
        success: true,
        data: {
          forYou: personalizedSchemes.data || [],
          seasonal: seasonalSchemes.data || [],
          trending: trendingSchemes.data || [],
          highValue: highValueSchemes.data || []
        }
      };

    } catch (error) {
      logger.error(`Dashboard recommendations error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to generate dashboard recommendations'
      };
    }
  }
}

module.exports = new RecommendationService();

// Made with Bob
