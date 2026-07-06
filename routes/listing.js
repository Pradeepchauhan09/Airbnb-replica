const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");


router.get("", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
});

router.get("/listings", wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}));

// New Route
router.get("/listings/new", isLoggedIn,(req, res) => {
    res.render("listings/new.ejs");
});

// Show Route
router.get("/listings/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.
    findById(id).
    populate({path: "reviews", 
        populate: {
        path: "author",
    },
    })
    .populate("owner");
    if(!listing){
        req.flash("error","listing does not exist");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
}));

// Create Route
router.post("/listings/",
    isLoggedIn,
    validateListing,
    wrapAsync(async (req, res, next) => {

        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        await newListing.save();
        req.flash("success","new Listing created");
        res.redirect("/listings");
    }));

// Edit Route
router.get("/listings/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","listing does not exist");
        res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { listing });
}));

// Update Route
router.put("/listings/:id",
    isLoggedIn,
    isOwner,
    validateListing,
    async (req, res) => {
        let { id } = req.params;
        await Listing.findByIdAndUpdate(id, { ...req.body.listing });
        req.flash("success","Listing Updated");
        res.redirect(`/listings/${id}`);
    });

// Delete Route
router.delete("/listings/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted");
    console.log(deletedListing);
    res.redirect("/listings");
}));
module.exports=router;