/*const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("skins");
});

module.exports = router;*/
const express = require("express");
const router = express.Router();
const marvelService = require("../services/marvelService");

router.get("/", async (req, res) => {
  try {

    const skins = await marvelService.getAllSkins();

    res.render("skins", {
      skins: skins
    });

  } catch (error) {
    console.error(error);
    res.send("Erreur lors du chargement des skins");
  }
});

module.exports = router;