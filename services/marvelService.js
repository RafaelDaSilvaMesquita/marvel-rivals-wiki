const axios = require('axios');

const api = axios.create({
    baseURL: process.env.BASE_URL,
    headers: {
        'x-api-key': process.env.MARVEL_API_KEY
    }
});

const getHeroes = async () => {
    try {
        const response = await api.get('/heroes');
        return response.data;
    } catch (error) {
        console.error('API Error:', error.response?.data || error.message);
        return null;
    }
};

async function getMaps() {
  try {
    const response = await axios.get(
      "https://marvelrivalsapi.com/api/v1/maps?page=1&limit=50",
      {
        headers: {
          "x-api-key": process.env.MARVEL_API_KEY
        }
      }
    );

    return response.data.maps || []; 

  } catch (error) {
    console.error("Maps API Error:", error.response?.data || error.message);
    return []; // En cas d'erreur, on renvoie un tableau vide pour éviter que le .forEach plante
  }
}

async function getAllSkins() {
  try {
    const heroes = await getHeroes();

    let skins = [];

    heroes.forEach(hero => {
      if (hero.costumes && hero.costumes.length > 0) {
        hero.costumes.forEach(costume => {
          skins.push({
            hero: hero.name,
            name: costume.name,
            image: costume.imageUrl
          });
        });
      }
    });

    return skins;

  } catch (error) {
    console.error("Skins Error:", error.message);
    return [];
  }
}

module.exports = {
    getHeroes,
    getMaps,
    getAllSkins
};