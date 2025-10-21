const BULKY_VOLUME = 1000000;
const BULKY_DIMENSION = 150;
const HEAVY_MASS = 20;

const sort = (width, height, length, mass) => {
  const dimensions = [ width, height, length ];
  const volume = dimensions.reduce((vol, dim) => vol * dim, 1);
  const bulky = volume >= BULKY_VOLUME || dimensions.find((dim) => dim >= BULKY_DIMENSION);
  const heavy = mass >= HEAVY_MASS;

  if (heavy && bulky) {
    return "REJECTED";
  }
  if (heavy || bulky) {
    return "SPECIAL";
  }
  return "STANDARD";
};

module.exports = sort;
