const aiService = require('../services/ai.service');

module.exports.getReview = async (req, res, next) => {
  const { code } = req.body;

  if (typeof code !== 'string' || !code.trim()) {
    return res.status(400).json({ message: 'Code is required.' });
  }

  try {
    const response = await aiService(code);
    return res.json(response);
  } catch (error) {
    return next(error);
  }
};
