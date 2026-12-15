const express= require("express");
const router= express.Router({mergeParams: true});

const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const Review= require("../models/review.js");
const { isLoggedIn, isReviewAuthor, validateReview } = require("../middleware.js");


//Create Route for Review
router.post("/", isLoggedIn, validateReview, wrapAsync( async (req, res)=>{
  let {id}= req.params;
  let listing= await Listing.findById(id);
  const review= new Review(req.body.review);
  review.author= req.user._id;
  listing.reviews.push(review);

  await review.save();
  await listing.save();
  req.flash("success", "Review Added Successfully.");
  res.redirect(`/listings/${id}`);
}));

//Delete Review Route
router.delete("/:reviewId",isLoggedIn, isReviewAuthor, async (req, res)=>{
  let {id, reviewId}= req.params;
  //console.log(reviewId);
  await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}}, );
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted Successfully.");
  res.redirect(`/listings/${id}`);
});

module.exports= router;