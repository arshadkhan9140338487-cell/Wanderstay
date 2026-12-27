const express= require("express");
const router= express.Router();
const categoryController= require("../../../controllers/listing-category");
const wrapAsync = require("../../../utils/wrapAsync.js");

router.get("/trending", wrapAsync(categoryController.trending));
router.get("/mountains", wrapAsync(categoryController.mountains));
router.get("/homes", wrapAsync(categoryController.homes));
router.get("/hotels", wrapAsync(categoryController.hotels));
router.get("/farm", wrapAsync(categoryController.farm));
router.get("/city", wrapAsync(categoryController.city));
router.get("/beach", wrapAsync(categoryController.beach));
router.get("/pools", wrapAsync(categoryController.pools));
router.get("/camping", wrapAsync(categoryController.camping));
router.get("/arctic", wrapAsync(categoryController.arctic));
router.get("/trending", wrapAsync(categoryController.trending));

module.exports = router;