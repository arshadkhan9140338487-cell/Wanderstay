const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
  };

module.exports.loginPage = (req, res) => {
  res.render("listings/newUser.ejs");
};

module.exports.showListing = async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");
    if (!listing) {
      req.flash("error", "Listing you are requested for does not exist.");
      return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
  };

module.exports.newListing = async (req, res) => {
      const listing = new Listing(req.body.listing);
      listing.owner = req.user._id;
      await listing.save();
      req.flash("success", "New Listing Created.");
      res.redirect("/listings");
    };

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing you are requested for does not exist.")
      return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", { listing });
  };

module.exports.editListingSave = async (req, res) => {
    let { id } = req.params;
    //console.log({...req.body.listing});
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    req.flash("success", "Listing Updated Successfully.");
    res.redirect(`/listings/${id}`);
  };

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted Successfully.");
    //console.log(deletedListing);
    res.redirect("/listings");
  };