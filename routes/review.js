const express= require("express");
const router= express.Router({mergeParams: true});

const { reviewSchema } = require("../schema.js");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review= require("../models/review.js");

const validateReview= (req, res, next)=>{
  let {error}= reviewSchema.validate(req.body);
  if(error){
    let errMsg= error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  }else{
    next();
  }
}

//Create Route for Review
router.post("/", validateReview, wrapAsync( async (req, res)=>{
  let {id}= req.params;
  let listing= await Listing.findById(id);
  const review= new Review(req.body.review);
  listing.reviews.push(review);

  await review.save();
  await listing.save();
  req.flash("success", "Review Added Successfully.");
  res.redirect(`/listings/${id}`);
}));

//Delete Review Route
router.delete("/:reviewId", async (req, res)=>{
  let {id, reviewId}= req.params;
  //console.log(reviewId);
  await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}}, );
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted Successfully.");
  res.redirect(`/listings/${id}`);
});

module.exports= router;