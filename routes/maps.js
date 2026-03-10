/*const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("maps");
});

module.exports = router;*/
const express = require("express");
const router = express.Router();
const marvelService = require("../services/marvelService");

router.get("/", async (req, res) => {
  try {
    const maps = await marvelService.getMaps();

    res.render("maps", {
      maps: maps
    });

  } catch (error) {
    console.error(error);
    res.send("Erreur lors du chargement des héros");
  }
});

module.exports = router;