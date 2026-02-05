const express = require('express');
const { getAllReviews, createReview } = require('../controllers/reviewController.js');
const { authenticate, restrict } = require('../middleware/verifyToken.js');

const router = express.Router({ mergeParams: true });

// To be implemented: reviewController
router.route('/').get(getAllReviews).post(authenticate, restrict(['patient']), createReview);

module.exports = router;
