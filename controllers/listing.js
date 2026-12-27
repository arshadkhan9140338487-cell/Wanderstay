const Listing = require("../models/listing");
const mbxStyles = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_API_KEY;
const geocodingClient = mbxStyles({ accessToken: mapToken });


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
  const response= await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
  .send()
  // console.log(response.body.features[0].geometry);
  // return res.send("Done");

 let {path, filename} = req.file;
 //console.log(path, "..", filename);
    //console.log("This is req.body:", req.body);
      const listing = new Listing(req.body.listing);
      listing.owner = req.user._id;
      listing.image.url = path;
      listing.image.filename = filename;
      listing.geometry = response.body.features[0].geometry;
      //console.log("This is listing: ", listing);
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
    let originalImageUrl= listing.image.url;
    originalImageUrl= originalImageUrl.replace("/upload", "/upload/h_300,w_250");
    //console.log(originalImageUrl);

    res.render("listings/edit.ejs", { listing, originalImageUrl });
  };

module.exports.editListingSave = async (req, res) => {
    let { id } = req.params;
    const response= await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
  .send()
    //console.log({...req.body.listing});
    req.body.listing.geometry = response.body.features[0].geometry;
    let listing= await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    
    if(typeof req.file !== "undefined"){
    let {path, filename} = req.file;
    listing.image.url = path;
    listing.image.filename = filename;
    await listing.save();
    };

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

