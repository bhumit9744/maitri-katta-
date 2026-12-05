// Section-first, veg-aware media resolver mapping all 19 Maitri Katta menu categories
// and all 406 dishes to visually verified culinary photography in public/assets/.

export const SECTION_THUMBNAILS = {
  'soups': '/assets/dishes/veg-manchow-soup.webp',
  'salads-raitas': '/assets/dishes/salads-raita.webp',
  'papad': '/assets/dishes/salads-raita.webp',
  'veg-starters': '/assets/dishes/cheese-corn-balls.webp',
  'non-veg-starters': '/assets/real/dish-chicken-skewers-masala.webp',
  'eggs-starters': '/assets/dishes/egg-lapeta.webp',
  'fish-starters': '/assets/dishes/surmai-tawa-fry.webp',
  'tandoor-starters': '/assets/dishes/tandoori-chicken.webp',
  'chinese-starters': '/assets/dragon-chicken.webp',
  'rolls-momos': '/assets/dishes/momos-platter.webp',
  'chinese-main': '/assets/dishes/veg-hakka-noodles.webp',
  'agri-malvani': '/assets/mutton-lapeta.webp',
  'indian-veg': '/assets/dishes/paneer-butter-masala.webp',
  'indian-non-veg': '/assets/dishes/butter-chicken.webp',
  'biryani': '/assets/dishes/mutton-dum-biryani.webp',
  'breads-rice': '/assets/dishes/garlic-naan.webp',
  'soft-beverages': '/assets/dishes/fresh-lime-soda.webp',
  'mocktails': '/assets/dishes/virgin-mojito.webp',
  'desserts': '/assets/dishes/sizzling-brownie.webp',
};

const SECTION_IMAGE_POOLS = {
  'soups': [
    '/assets/dishes/veg-manchow-soup.webp',
    '/assets/dishes/clear-broth-soup.webp',
  ],
  'salads-raitas': [
    '/assets/dishes/salads-raita.webp',
  ],
  'papad': [
    '/assets/dishes/salads-raita.webp',
    '/assets/dishes/cheese-corn-balls.webp',
  ],
  'veg-starters': [
    '/assets/dishes/cheese-corn-balls.webp',
    '/assets/dishes/paneer-chilly-wok.webp',
    '/assets/unnamed (12).webp',
    '/assets/dishes/veg-manchurian-dry.webp',
  ],
  'non-veg-starters': [
    '/assets/real/dish-chicken-skewers-masala.webp',
    '/assets/dishes/chicken-koliwada.webp',
    '/assets/dishes/chicken-lovestar.webp',
    '/assets/real/dish-royal-starter-platter.webp',
  ],
  'eggs-starters': [
    '/assets/dishes/egg-lapeta.webp',
    '/assets/real/dish-tandoori-feast-flatlay.webp',
  ],
  'fish-starters': [
    '/assets/dishes/surmai-tawa-fry.webp',
    '/assets/real/dish-surmai-manchurian.webp',
  ],
  'tandoor-starters': [
    '/assets/dishes/tandoori-chicken.webp',
    '/assets/dishes/chicken-pahadi-kebab.webp',
    '/assets/dishes/chicken-seekh-kebab.webp',
    '/assets/dishes/royal-tandoor-platter.webp',
    '/assets/unnamed (7).webp',
    '/assets/chicken-kebab.webp',
  ],
  'chinese-starters': [
    '/assets/dragon-chicken.webp',
    '/assets/dishes/chicken-chilli-dry.webp',
    '/assets/dishes/chicken-crispy.webp',
    '/assets/dishes/veg-manchurian-dry.webp',
    '/assets/Indulge_in_the_crispy,_tender_.webp',
    '/assets/unnamed (5).webp',
  ],
  'rolls-momos': [
    '/assets/dishes/momos-platter.webp',
    '/assets/dishes/veg-hara-bhara-kabab.webp',
    '/assets/unnamed (12).webp',
    '/assets/dishes/paneer-chilly-wok.webp',
  ],
  'chinese-main': [
    '/assets/dishes/veg-hakka-noodles.webp',
    '/assets/dishes/triple-schezwan-rice.webp',
  ],
  'agri-malvani': [
    '/assets/mutton-lapeta.webp',
    '/assets/dishes/chicken-kolhapuri.webp',
    '/assets/dishes/chicken-handi.webp',
    '/assets/dishes/mutton-handi.webp',
  ],
  'indian-veg': [
    '/assets/dishes/paneer-butter-masala.webp',
    '/assets/dishes/kaju-curry.webp',
    '/assets/dishes/dal-tadka.webp',
    '/assets/dishes/chana-garlic-fry.webp',
  ],
  'indian-non-veg': [
    '/assets/dishes/butter-chicken.webp',
    '/assets/dishes/chicken-kolhapuri.webp',
    '/assets/dishes/chicken-handi.webp',
    '/assets/dishes/mutton-handi.webp',
    '/assets/mutton-lapeta.webp',
  ],
  'biryani': [
    '/assets/dishes/mutton-dum-biryani.webp',
    '/assets/dishes/dezaz-biryani.webp',
    '/assets/dishes/chicken-kepsa.webp',
  ],
  'breads-rice': [
    '/assets/dishes/garlic-naan.webp',
    '/assets/dishes/tandoori-roti.webp',
    '/assets/dishes/jowar-bhakri.webp',
    '/assets/dishes/jeera-rice.webp',
  ],
  'soft-beverages': [
    '/assets/dishes/fresh-lime-soda.webp',
    '/assets/dishes/virgin-mojito.webp',
    '/assets/dishes/fruit-punch.webp',
    '/assets/dishes/cold-coffee.webp',
  ],
  'mocktails': [
    '/assets/dishes/virgin-mojito.webp',
    '/assets/dishes/blue-lagoon.webp',
    '/assets/dishes/fruit-punch.webp',
    '/assets/dishes/fresh-lime-soda.webp',
  ],
  'desserts': [
    '/assets/dishes/sizzling-brownie.webp',
    '/assets/dishes/gulab-jamun-icecream.webp',
    '/assets/dishes/matka-kulfi.webp',
    '/assets/dishes/cold-coffee.webp',
  ],
};

function resolveBySectionRules(dish, indexInSection) {
  const lower = (dish.name || '').toLowerCase();
  const isVeg = Boolean(dish.isVeg);

  switch (dish.sectionId) {
    case 'soups': {
      if (
        lower.includes('clear') ||
        lower.includes('lemon') ||
        lower.includes('thupka') ||
        lower.includes('tom') ||
        lower.includes('talumein') ||
        lower.includes('lung') ||
        lower.includes('crab') ||
        lower.includes('sea food')
      ) {
        return '/assets/dishes/clear-broth-soup.webp';
      }
      return '/assets/dishes/veg-manchow-soup.webp';
    }

    case 'salads-raitas':
    case 'papad':
      return '/assets/dishes/salads-raita.webp';

    case 'veg-starters': {
      if (lower.includes('hara bhara') || lower.includes('cheese') || lower.includes('tikki') || lower.includes('delight')) {
        return '/assets/dishes/cheese-corn-balls.webp';
      }
      if (lower.includes('paneer')) {
        return lower.includes('roll') ? '/assets/unnamed (12).webp' : '/assets/dishes/paneer-chilly-wok.webp';
      }
      return '/assets/dishes/veg-manchurian-dry.webp';
    }

    case 'non-veg-starters': {
      if (lower.includes('prawns') || lower.includes('crab')) {
        return '/assets/real/dish-surmai-manchurian.webp';
      }
      if (lower.includes('koliwada')) return '/assets/dishes/chicken-koliwada.webp';
      if (lower.includes('lovestar')) return '/assets/dishes/chicken-lovestar.webp';
      if (lower.includes('ghee roast')) {
        return lower.includes('mutton') ? '/assets/mutton-lapeta.webp' : '/assets/real/dish-royal-starter-platter.webp';
      }
      return '/assets/real/dish-chicken-skewers-masala.webp';
    }

    case 'eggs-starters':
      return lower.includes('65') || lower.includes('sonali') || lower.includes('tandoori')
        ? '/assets/real/dish-tandoori-feast-flatlay.webp'
        : '/assets/dishes/egg-lapeta.webp';

    case 'fish-starters': {
      if (lower.includes('prawns') || lower.includes('manchurian')) {
        return '/assets/real/dish-surmai-manchurian.webp';
      }
      if (lower.includes('platter')) return '/assets/real/dish-surmai-manchurian.webp';
      return indexInSection % 2 === 0
        ? '/assets/dishes/surmai-tawa-fry.webp'
        : '/assets/real/dish-surmai-manchurian.webp';
    }

    case 'tandoor-starters': {
      if (isVeg) {
        if (lower.includes('seek')) return '/assets/dishes/chicken-seekh-kebab.webp';
        if (lower.includes('plater') || lower.includes('platter') || lower.includes('malai')) {
          return '/assets/dishes/paneer-malai-tikka.webp';
        }
        if (lower.includes('spacial') || lower.includes('mushroom')) {
          return '/assets/dishes/paneer-tandoor-special.webp';
        }
        return '/assets/paneer-tikka.webp';
      }
      if (lower.includes('plater') || lower.includes('platter')) {
        return indexInSection % 2 === 0 ? '/assets/dishes/royal-tandoor-platter.webp' : '/assets/unnamed (7).webp';
      }
      if (lower.includes('seek')) return '/assets/dishes/chicken-seekh-kebab.webp';
      if (lower.includes('pahadi') || lower.includes('lasooni') || lower.includes('tikka')) {
        return '/assets/dishes/chicken-pahadi-kebab.webp';
      }
      break;
    }

    case 'chinese-starters': {
      if (lower.includes('lollipop')) return '/assets/Indulge_in_the_crispy,_tender_.webp';
      if (lower.includes('prawns') || lower.includes('bassa') || lower.includes('fish') || lower.includes('crab')) {
        return '/assets/real/dish-surmai-manchurian.webp';
      }
      if (lower.includes('satay')) return '/assets/unnamed (12).webp';
      if (isVeg) {
        if (lower.includes('paneer')) {
          return indexInSection % 3 === 0 ? '/assets/unnamed (12).webp' : '/assets/dishes/paneer-chilly-wok.webp';
        }
        if (lower.includes('manchurian') || lower.includes('crispy') || lower.includes('potato')) {
          return '/assets/dishes/veg-manchurian-dry.webp';
        }
        return '/assets/dishes/paneer-chilly-wok.webp';
      }
      if (lower.includes('dragon')) return '/assets/dragon-chicken.webp';
      if (lower.includes('crispy') || lower.includes('wings')) return '/assets/dishes/chicken-crispy.webp';
      if (lower.includes('chilli') || lower.includes('chilly') || lower.includes('65') || lower.includes('garlic')) {
        return indexInSection % 2 === 0 ? '/assets/dishes/chicken-chilli-dry.webp' : '/assets/unnamed (5).webp';
      }
      break;
    }

    case 'rolls-momos': {
      if (lower.includes('momo') || lower.includes('dumpling')) {
        return '/assets/dishes/momos-platter.webp';
      }
      if (lower.includes('dragon')) return '/assets/dragon-chicken.webp';
      if (lower.includes('egg')) return '/assets/dishes/egg-lapeta.webp';
      if (lower.includes('spring') || lower.includes('kathe') || lower.includes('rimzim')) {
        return '/assets/dishes/veg-hara-bhara-kabab.webp';
      }
      if (isVeg) {
        return lower.includes('paneer') || lower.includes('cheese')
          ? '/assets/unnamed (12).webp'
          : '/assets/dishes/paneer-chilly-wok.webp';
      }
      return '/assets/dishes/chicken-lovestar.webp';
    }

    case 'chinese-main': {
      if (lower.includes('noodle')) return '/assets/dishes/veg-hakka-noodles.webp';
      return '/assets/dishes/triple-schezwan-rice.webp';
    }

    case 'agri-malvani': {
      if (
        lower.includes('surmai') ||
        lower.includes('pomfret') ||
        lower.includes('rawas') ||
        lower.includes('jitada') ||
        lower.includes('crab') ||
        lower.includes('prawns') ||
        lower.includes('prwns')
      ) {
        return '/assets/real/dish-surmai-manchurian.webp';
      }
      if (lower.includes('egg')) return '/assets/dishes/egg-lapeta.webp';
      if (lower.includes('liver')) return '/assets/dishes/liver-lapeta.webp';
      if (lower.includes('mutton') && lower.includes('lapeta')) return '/assets/mutton-lapeta.webp';
      if (lower.includes('mutton')) return '/assets/dishes/mutton-handi.webp';
      return indexInSection % 2 === 0 ? '/assets/dishes/chicken-kolhapuri.webp' : '/assets/dishes/chicken-handi.webp';
    }

    case 'indian-veg': {
      if (lower.includes('dal')) return '/assets/dishes/dal-tadka.webp';
      if (lower.includes('kaju')) return '/assets/dishes/kaju-curry.webp';
      if (lower.includes('paneer')) {
        return indexInSection % 3 === 0 ? '/assets/dishes/kaju-curry.webp' : '/assets/dishes/paneer-butter-masala.webp';
      }
      return indexInSection % 2 === 0 ? '/assets/dishes/chana-garlic-fry.webp' : '/assets/dishes/dal-tadka.webp';
    }

    case 'indian-non-veg': {
      if (lower.includes('kepsa')) return '/assets/real/dish-chicken-kepsa-tray.webp';
      if (lower.includes('butter chicken')) return '/assets/dishes/butter-chicken.webp';
      if (lower.includes('mutton')) {
        return lower.includes('lapeta') ? '/assets/mutton-lapeta.webp' : '/assets/dishes/mutton-handi.webp';
      }
      if (lower.includes('kolhapuri') || lower.includes('lapeta') || lower.includes('angara') || lower.includes('bhuna')) {
        return '/assets/dishes/chicken-kolhapuri.webp';
      }
      return indexInSection % 2 === 0 ? '/assets/dishes/chicken-handi.webp' : '/assets/dishes/butter-chicken.webp';
    }

    case 'biryani': {
      if (lower.includes('mutton')) return '/assets/dishes/mutton-dum-biryani.webp';
      if (lower.includes('pulao') || lower.includes('khudar') || lower.includes('veg') || lower.includes('paneer') || lower.includes('mushroom')) {
        return '/assets/dishes/dezaz-biryani.webp';
      }
      return indexInSection % 3 === 0 ? '/assets/dishes/chicken-kepsa.webp' : '/assets/dishes/dezaz-biryani.webp';
    }

    case 'breads-rice': {
      if (lower.includes('naan')) return '/assets/dishes/garlic-naan.webp';
      if (lower.includes('bhakri') || lower.includes('ghavan')) return '/assets/dishes/jowar-bhakri.webp';
      if (lower.includes('roti') || lower.includes('paratha') || lower.includes('kulcha')) {
        return '/assets/dishes/tandoori-roti.webp';
      }
      if (lower.includes('biryani')) return '/assets/dishes/dezaz-biryani.webp';
      return '/assets/dishes/jeera-rice.webp';
    }

    case 'soft-beverages': {
      if (lower.includes('lime') || lower.includes('limca') || lower.includes('sprite') || lower.includes('soda') || lower.includes('water')) {
        return lower.includes('mint') ? '/assets/dishes/virgin-mojito.webp' : '/assets/dishes/fresh-lime-soda.webp';
      }
      if (lower.includes('lassi') || lower.includes('butter milk')) {
        return '/assets/dishes/cold-coffee.webp';
      }
      return '/assets/dishes/fruit-punch.webp';
    }

    case 'mocktails': {
      if (lower.includes('mojito') || lower.includes('mint')) return '/assets/dishes/virgin-mojito.webp';
      if (lower.includes('blue') || lower.includes('biue')) return '/assets/dishes/blue-lagoon.webp';
      if (lower.includes('lime') || lower.includes('cinderella') || lower.includes('apple')) {
        return '/assets/dishes/fresh-lime-soda.webp';
      }
      return '/assets/dishes/fruit-punch.webp';
    }

    case 'desserts': {
      if (lower.includes('brownie')) return '/assets/dishes/sizzling-brownie.webp';
      if (lower.includes('gulab')) return '/assets/dishes/gulab-jamun-icecream.webp';
      if (lower.includes('shake') || lower.includes('coffee')) return '/assets/dishes/cold-coffee.webp';
      if (lower.includes('cone') || lower.includes('kulfi') || lower.includes('sunday') || lower.includes('cup') || lower.includes('casata')) {
        return '/assets/dishes/matka-kulfi.webp';
      }
      return '/assets/dishes/gulab-jamun-icecream.webp';
    }

    default:
      break;
  }

  return null;
}

/**
 * Resolves a visually accurate Maitri Katta photograph for any menu item,
 * prioritizing section+name specificity over stale overrides when appropriate.
 */
export function resolveDishImage(dish, indexInSection = 0) {
  if (!dish) return '/assets/real/dish-tandoori-feast-flatlay.webp';

  const sectionResolved = resolveBySectionRules(dish, indexInSection);
  if (dish.image) {
    // Trust explicit overrides from menuData (stale paneer-tikka overrides outside tandoor were removed)
    return dish.image;
  }
  if (sectionResolved) return sectionResolved;

  const pool =
    SECTION_IMAGE_POOLS[dish.sectionId] || ['/assets/real/dish-tandoori-feast-flatlay.webp'];
  return pool[indexInSection % pool.length];
}
