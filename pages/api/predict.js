const PatternMatcher = require('../../lib/patternMatcher');
const predictor = new PatternMatcher();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { price } = req.body;
    const bitflipPrice = parseFloat(price);
    
    if (isNaN(bitflipPrice)) {
      return res.status(400).json({ error: 'Invalid price' });
    }

    predictor.addPrice(bitflipPrice);
    const prediction = predictor.predictNextPrice();

    if (!prediction) {
      return res.json({
        currentPrice: bitflipPrice.toFixed(2),
        predictedPrice: 'Not enough data',
        recommendation: 'HOLD'
      });
    }

    res.json({
      currentPrice: bitflipPrice.toFixed(2),
      predictedPrice: prediction.predictedPrice,
      recommendation: prediction.recommendation
    });

  } catch (error) {
    res.status(500).json({ error: 'Prediction failed: ' + error.message });
  }
}