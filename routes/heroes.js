const express = require("express");
const router = express.Router();
const marvelService = require("../services/marvelService");

router.get("/", async (req, res) => {
  try {
    const heroes = await marvelService.getHeroes();

    res.render("heroes", {
      heroes: heroes
    });

  } catch (error) {
    res.send("Erreur lors du chargement des héros");
  }
});

router.get("/:id", async (req, res) => {

  try {

    const heroes = await marvelService.getHeroes();

    const hero = heroes.find(h => 
      h.id.toString() === req.params.id
    );

    console.log(hero);   // 👈 AJOUTE ÇA

    res.render("hero", {
      hero: hero
    });

  } catch (error) {

    res.send("Erreur lors du chargement du héros");

  }

});

module.exports = router;