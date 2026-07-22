export interface MenuItem {
  id: string;
  name: string;
  category: 'signature' | 'regional' | 'modern' | 'beverages' | 'desserts';
  categoryLabel: string;
  price: string;
  priceNum: number;
  description: string;
  heritageNote?: string;
  pairing?: string;
  prepTime?: string;
  ingredients: string[];
  tags: string[];
  image: string;
  isPopular?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // Signature Collection
  {
    id: 'item-1',
    name: 'Truffle Dal Bukhara',
    category: 'signature',
    categoryLabel: 'Chapter I — Signature',
    price: '₹1,850',
    priceNum: 1850,
    description: 'Black lentils slow-cooked for 36 hours over charcoal, finished with white truffle oil, cultured cream, and tempered organic butter.',
    heritageNote: 'Originally a staple of the Northwest Frontier, our rendition incorporates the earthy notes of Piedmont white truffles to bridge continents.',
    pairing: 'Barolo DOCG 2017',
    prepTime: '36 Hours',
    ingredients: ['Urad Dal', 'Piedmont White Truffle Oil', 'Cultured Butter', 'Smoked Tomatoes', 'Gold Leaf Garnish'],
    tags: ['Chef Signature', 'Vegetarian', 'Slow Cooked'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt_dyor-rfXcWPn0x_OzAxL5Pdqwqrj13Mta8NgQYnNnLMDtKVug4iI1XBn6pCnV3QWqNe4rREw6et6UxlcFR64UvhV-NKrM4UhELCT3rRIP2JBl8KWAgTW805V1Ugx-XSRJfSKHY8Y2POao_Fo9pu8aB7d-Yb_PIDysJv5KsdDX2iQCmGyLi8b95N8fjDeDxBdnFcu9q8eGeBSqJYqVpykpMoFE7INDcApH1KcQuvLxiBRowEtIAKKxx0s50YUliGse8zNAVh0w4',
    isPopular: true
  },
  {
    id: 'item-2',
    name: 'Saffron Lobster Curry',
    category: 'signature',
    categoryLabel: 'Chapter I — Signature',
    price: '₹3,200',
    priceNum: 3200,
    description: 'Poached Atlantic lobster tail in a velvety Kashmiri saffron infused broth with pickled pearl onions and coastal samphire.',
    heritageNote: 'The saffron is sourced directly from Pampore fields, infused overnight to extract the purest golden hue and delicate floral aroma.',
    pairing: 'Meursault Premier Cru 2019',
    prepTime: '45 Mins',
    ingredients: ['Atlantic Lobster', 'Pampore Saffron', 'Coconut Milk', 'Pickled Pearl Onions', 'Coastal Samphire'],
    tags: ['Seafood', 'Gluten-Free', 'Prestige'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGNgo6TOJEOqQ65ip6kC4KdIh3HmtwsKZdSMPr-5FDFg1xTE07b-2EsASWdoYDBdS2DaO8udoZmPw4s-r2-EYQMpx3xMWEu694xqZEIIHeRMraJGnrvs5X4XvxdrFYh6patRqsDTQ-uNvKFUAfK2YC8RAB4V1spdNV2CXpL7gBJw0X8pnTmP8ufb-TOIvL8SMdvfVFr9ZAmSz5vcsHjibp8gmhvoN5zEpD6M78N3f-oRBiQXngSdY6W3BBCWUizeH0uBgYnh7i2e8',
    isPopular: true
  },
  {
    id: 'item-3',
    name: 'Heritage Lamb Rack & 24K Gold',
    category: 'signature',
    categoryLabel: 'Chapter I — Signature',
    price: '₹3,800',
    priceNum: 3800,
    description: '45-day dry-aged lamb rack with pomegranate reduction, mustard silk purée, saffron foam, edible purple pansies, and 24K gold leaf flakes.',
    heritageNote: 'Sourced from rolling heritage pastures, prepared using centuries-old royal Mughlai roasting techniques combined with modern sous-vide precision.',
    pairing: 'Château Margaux Grand Cru 2015',
    prepTime: '48 Hours',
    ingredients: ['Dry-Aged Lamb', '24K Edible Gold Leaf', 'Pomegranate Reduction', 'Saffron Air Foam', 'Micro Edible Flowers'],
    tags: ['Chef Signature', 'Royal Feast', '24K Gold'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEyItRMfOucdB292rMrs5y4lH2BeKZB6uCi_B6nYBlsuNMR6G7ok3oEulHpZ5bI7hoqEHW3puZT_N4ppjTcQr9ifnWu6ijj8q03SrEgVy9USD9L2t2pGsxdUjTxDmgiW644FQIxqAYe3ueiHV5bfPzQRhQs7GRF543FBcZwMnd7NiY6Jqrxxsc6J-fnNbItC-sVrlPI0XubSkam-zTIk2bwlpVcLLOwAcnQ1OUGfbguhjL8JCGRFhzbSG4Scj7PjtNsphY2o_AQWE',
    isPopular: true
  },
  {
    id: 'item-4',
    name: 'Glacial Trout & Caviar Clouds',
    category: 'signature',
    categoryLabel: 'Chapter I — Signature',
    price: '₹2,950',
    priceNum: 2950,
    description: 'Cold-smoked river trout served with a citrus air emulsion, pickled sea fennel, and a generous dollop of Ossetra caviar.',
    heritageNote: 'Inspired by the fresh river currents of Sonepur, smoked gently over aged cherrywood to preserve delicate fat structures.',
    pairing: 'Dom Pérignon Vintage 2013',
    prepTime: '24 Hours',
    ingredients: ['River Trout', 'Ossetra Caviar', 'Cherrywood Smoke', 'Lemon Air Foam', 'Sea Fennel'],
    tags: ['Raw & Smoked', 'Caviar Special', 'Gluten-Free'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2_wU-lzyIJCWuWw3uY4HRDN7_t77vLTdgSzjZqDw1MfeiZ9UUzafBpPTKVj0ssrwuBmevQS9P933dDd5LCvyBuMfZOKNxn0zM4wQqYMP6gLDZEI7hetbhjlk6vc73KOFlxKNL2qkb6J8_RrK70Tx45cbEEA2P3MOT3q5QjQErS6IO2-UJ_wBh7ftn7a67E5Rdo1hMEiIjtls67J_cZJYViCfC4mZlbeEF3L_bQ2skwXu_SyfV8MRDJ7ImwkHTiXhVnRBF7fuf148',
    isPopular: false
  },

  // Regional Bihar Collection
  {
    id: 'item-5',
    name: 'Deconstructed Litti Chokha',
    category: 'regional',
    categoryLabel: 'Chapter II — Regional Bihar',
    price: '₹1,450',
    priceNum: 1450,
    description: 'Smoked roasted sattu spheres infused with carom & nigella seeds, roasted eggplant velvet foam, and clarified A2 cow ghee drops.',
    heritageNote: 'A refined homage to Bihar’s rustic staple, elevating everyday comforting flavors into an artistic multidimensional tasting experience.',
    pairing: 'Sula Grenache Rosé 2021',
    prepTime: '25 Mins',
    ingredients: ['Roasted Chana Sattu', 'A2 Cow Ghee', 'Smoked Baingan', 'Raw Mustard Oil', 'Ajwain & Kalonji'],
    tags: ['Biheri Heritage', 'Vegetarian', 'Deconstructed'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2_wU-lzyIJCWuWw3uY4HRDN7_t77vLTdgSzjZqDw1MfeiZ9UUzafBpPTKVj0ssrwuBmevQS9P933dDd5LCvyBuMfZOKNxn0zM4wQqYMP6gLDZEI7hetbhjlk6vc73KOFlxKNL2qkb6J8_RrK70Tx45cbEEA2P3MOT3q5QjQErS6IO2-UJ_wBh7ftn7a67E5Rdo1hMEiIjtls67J_cZJYViCfC4mZlbeEF3L_bQ2skwXu_SyfV8MRDJ7ImwkHTiXhVnRBF7fuf148',
    isPopular: true
  },
  {
    id: 'item-6',
    name: 'Ahuna Champaran Mutton',
    category: 'regional',
    categoryLabel: 'Chapter II — Regional Bihar',
    price: '₹2,100',
    priceNum: 2100,
    description: 'Tender tenderloin mutton slow-cooked in hand-sealed mud pots over embers with whole garlic cloves, mustard oil, and ground heritage spices.',
    heritageNote: 'Prepared following the iconic Champaran earthenware vessel technique, sealed with wheat dough to trap every drop of aromatic steam.',
    pairing: 'Syrah Reserve 2018',
    prepTime: '3.5 Hours',
    ingredients: ['Young Goat Mutton', 'Whole Garlic Bulbs', 'Cold-Pressed Mustard Oil', 'Hand-Pounded Spices'],
    tags: ['Clay Pot', 'Biheri Special', 'Signature Meat'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt_dyor-rfXcWPn0x_OzAxL5Pdqwqrj13Mta8NgQYnNnLMDtKVug4iI1XBn6pCnV3QWqNe4rREw6et6UxlcFR64UvhV-NKrM4UhELCT3rRIP2JBl8KWAgTW805V1Ugx-XSRJfSKHY8Y2POao_Fo9pu8aB7d-Yb_PIDysJv5KsdDX2iQCmGyLi8b95N8fjDeDxBdnFcu9q8eGeBSqJYqVpykpMoFE7INDcApH1KcQuvLxiBRowEtIAKKxx0s50YUliGse8zNAVh0w4',
    isPopular: true
  },
  {
    id: 'item-7',
    name: 'Sonepur Riverfront Fish Fry',
    category: 'regional',
    categoryLabel: 'Chapter II — Regional Bihar',
    price: '₹1,650',
    priceNum: 1650,
    description: 'Crispy river-side Katla medallions marinated in spicy yellow mustard paste, lemon, and bishop seeds, shallow pan-seared to perfection.',
    heritageNote: 'Inspired by the bustling dusk stalls along the Gandak river, elevated with artisanal green mango chutney.',
    pairing: 'Sauvignon Blanc 2022',
    prepTime: '20 Mins',
    ingredients: ['Fresh River Fish', 'Yellow Mustard Paste', 'Raw Mango Chutney', 'Ajwain', 'Turmeric'],
    tags: ['Fresh River Catch', 'Crispy', 'Regional'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGNgo6TOJEOqQ65ip6kC4KdIh3HmtwsKZdSMPr-5FDFg1xTE07b-2EsASWdoYDBdS2DaO8udoZmPw4s-r2-EYQMpx3xMWEu694xqZEIIHeRMraJGnrvs5X4XvxdrFYh6patRqsDTQ-uNvKFUAfK2YC8RAB4V1spdNV2CXpL7gBJw0X8pnTmP8ufb-TOIvL8SMdvfVFr9ZAmSz5vcsHjibp8gmhvoN5zEpD6M78N3f-oRBiQXngSdY6W3BBCWUizeH0uBgYnh7i2e8',
    isPopular: false
  },

  // Modern Indian Collection
  {
    id: 'item-8',
    name: 'Edible Charcoal Paneer',
    category: 'modern',
    categoryLabel: 'Chapter III — Modern Indian',
    price: '₹1,250',
    priceNum: 1250,
    description: 'Artisanal organic cottage cheese coated in coconut charcoal ash, glazed with wild ginger honey and served over fenugreek fondue.',
    heritageNote: 'Combines detoxifying coconut charcoal with age-old cottage cheese craft for a striking visual & taste contrast.',
    pairing: 'Pinot Noir 2020',
    prepTime: '20 Mins',
    ingredients: ['Organic Paneer', 'Activated Coconut Ash', 'Ginger Honey Glaze', 'Fenugreek Cream'],
    tags: ['Modern Visual', 'Vegetarian', 'Avant-Garde'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWJH8mQgMXBXyyG8inaJAQKudO86W4MXfRnXCJNqugYnSIsVQ8AdnUrDgp3WeTj052f8CrWUK-dff4BWtp8Rkhf8BZSzI1SoCn4ROUtshcL6q_DofuacqFX0Yq6uWkkanCqESrJPQ-mrA6eqUHjvsD5bRmdfFxczrVWmU-ky3T7KJF0MoXnrSwlI9HBwAYXuo4Df_agHgIoCKsLGTNwCUwc2ttlMC2AiJSGIa3g7b7t3CYPvLDB7RvOyEfNteqGjgDa6qK3XlritA',
    isPopular: true
  },
  {
    id: 'item-9',
    name: 'Butter Chicken Terrine',
    category: 'modern',
    categoryLabel: 'Chapter III — Modern Indian',
    price: '₹1,650',
    priceNum: 1650,
    description: 'Layered pulled tandoori chicken pressed with makhani reduction gelée, served cold with garlic naan crisp chips and micro basil.',
    heritageNote: 'Deconstructs India’s global culinary icon into a sophisticated French terrine structure.',
    pairing: 'Chardonnay Reserve 2021',
    prepTime: '4 Hours',
    ingredients: ['Tandoori Chicken', 'Makhani Sauce Reduction', 'Fenugreek Oil', 'Dehydrated Naan Chips'],
    tags: ['Deconstructed', 'Cold Starter', 'Chef Special'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf0Hhv6aSXqVGpHnkfS4AB3bu1D1Mdsu6oflHUd3yFwK3gXQJAnxs4flp75BWOYNmLlgWIvqdvaVNIz0aFKkbQrj8xfSVC_vBjDKiPxDAGD7azo2BSWqQwjdMI_eR_q5phUSabrJG9RtzjHBKKk1dONXPLGazUOF0Im5u7EAnZQaklojbsiahvlB91iv_mrHG8mkSS5dqYCcqRG5hJ4Spox2SbdgrA5uQFnkdlipbmxp98ooqm3QTwffyq7dDGKHzjVzyfg638Hrc',
    isPopular: true
  },
  {
    id: 'item-10',
    name: 'Foraged Earth Morel Risotto',
    category: 'modern',
    categoryLabel: 'Chapter III — Modern Indian',
    price: '₹2,450',
    priceNum: 2450,
    description: 'Himalayan wild morels and chanterelle mushrooms cooked with aged Acquerello rice, kalonji butter, and truffle foam.',
    heritageNote: 'Hand-picked by local foragers in Kashmir after first rains, simmered slowly with aromatic Indian ghee.',
    pairing: 'Brunello di Montalcino 2016',
    prepTime: '30 Mins',
    ingredients: ['Himalayan Morels', 'Chanterelles', 'Acquerello Rice', 'Black Truffle Foam', 'Kalonji'],
    tags: ['Foraged Mushrooms', 'Vegetarian', 'Luxury Rice'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDx5V2pHdDhK7c91rI92G2buBrSkyosbDd6YQkwnt13i_2ZQtBBzCAMwJk12ffU9i-3hQ0OPJo_4grsGrYwO4hQYdA9bi7_rNOlsUlf56amXQGBgiqBkAeRvXFaMhZHY6n8FDk5GH5nBx1jEEs6VeiWVUwHpqg2-8lwJKAw9OU0a5l_GZzOlMy_BFvv6LqyQ7VDvIU6utRQRQabB2P1nSW1r8BdgQnC7Lx2TxFmIoM81hoPWJgF6isup5OE_2GMJKFNS016JQ_Khs',
    isPopular: false
  },

  // Beverages & Cellar
  {
    id: 'item-11',
    name: 'Royal Saffron Champagne Elixir',
    category: 'beverages',
    categoryLabel: 'Cellar & Elixirs',
    price: '₹1,900',
    priceNum: 1900,
    description: 'Dom Pérignon 2013, Kashmiri saffron syrup, edible 24K gold dust, and rose hydrosol mist.',
    ingredients: ['Dom Pérignon', 'Kashmiri Saffron', '24K Gold Flakes', 'Damask Rose Water'],
    tags: ['Signature Drink', '24K Gold', 'Champagne'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtBr06kh6g2UxAFf8X87ckal-56rG3B5N6KKC77bBoCG40bdFx5EtwbV9Uv7MVauUR_RvIbo07menr7AylXc9CkyrfI-PjLWfclZmYmCRG47z-CcpSwNfSN_LMZ5U9eCuHMTw5Iezlre3FhsJOL3VjFzeS48qkOnAufmk-53A8EyQNStG80BQwgNxbgQ6czK7zfZ04ZQu0G31ininE6C1C5rAt-PMMKjxKPSgSpUkh9mWZ7l7aLlFgyaWE9G-dPYMXByug4gd3ob0',
    isPopular: true
  },
  {
    id: 'item-12',
    name: 'Riverfront Twilight Smoked Old Fashioned',
    category: 'beverages',
    categoryLabel: 'Cellar & Elixirs',
    price: '₹1,450',
    priceNum: 1450,
    description: 'Single malt scotch aged in Bihar teak oak casks, clove-infused jaggery bitters, smoked with dried star anise.',
    ingredients: ['Single Malt Scotch', 'Smoked Star Anise', 'Clove Jaggery Bitters', 'Ice Sphere'],
    tags: ['Craft Cocktails', 'Smoked', 'Whisky'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAw-vTgCu0i2vQNbB-KdX40VITK09uzk0TT6YrG-o0f6MJqKb6HpFFLO-R6e4FiCgN3VW_KiQuPC8rAghOv9W4b3HX2uMp6WdI4iN6HeyNNdtYxV6yY-NB3x4XdVRFmlROOm3wiUFzPo6f9sEG1B0d80eFbd_4ePgrqriZaxPmI2yC-75y3fgTJymSWRT4ZsE7MHvumna6nERaHyOQJ5YGhb_UUoMlW17Al0zdRtBUDV5EC2IeeqBiNXAPqdFVq8NlL5Zd__aOZLls',
    isPopular: false
  }
];

export const GALLERY_IMAGES = [
  {
    title: 'Prime Riverside Sanctuary',
    subtitle: 'Floor-to-ceiling vistas where sacred water meets your table.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdkeYeZ25kRXoGlFKRiQY9kZXijbB7YG3t-1wyFmiyGz-eyMfv_awne2thdPBhUF3djvn9xGd7k-2tObmN7Bw6fXrN03BikEaMtBiAAizDJHXkn3h-m-2KoNysGfobBBhP0P6Kvc_mk2b3QN3K8BRrOT7w0jYSL07ra4Mj9d19bBXBWzfy8vdkrDtMzufxi_g55R5-aspyAjDi2mB3hNs0yLdzoK2jcJhy_gUkvKc_UTFIJ__f04e9ieEevURadHTMNyCf6WPYA38',
    category: 'Architecture'
  },
  {
    title: 'The Reserve Cellar',
    subtitle: 'Over 800 vintages stored in temperature-controlled riverfront vaults.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf0Hhv6aSXqVGpHnkfS4AB3bu1D1Mdsu6oflHUd3yFwK3gXQJAnxs4flp75BWOYNmLlgWIvqdvaVNIz0aFKkbQrj8xfSVC_vBjDKiPxDAGD7azo2BSWqQwjdMI_eR_q5phUSabrJG9RtzjHBKKk1dONXPLGazUOF0Im5u7EAnZQaklojbsiahvlB91iv_mrHG8mkSS5dqYCcqRG5hJ4Spox2SbdgrA5uQFnkdlipbmxp98ooqm3QTwffyq7dDGKHzjVzyfg638Hrc',
    category: 'Cellar'
  },
  {
    title: 'Culinary Precision Plating',
    subtitle: 'Each dish crafted with avant-garde aesthetics and gold leaf touches.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEyItRMfOucdB292rMrs5y4lH2BeKZB6uCi_B6nYBlsuNMR6G7ok3oEulHpZ5bI7hoqEHW3puZT_N4ppjTcQr9ifnWu6ijj8q03SrEgVy9USD9L2t2pGsxdUjTxDmgiW644FQIxqAYe3ueiHV5bfPzQRhQs7GRF543FBcZwMnd7NiY6Jqrxxsc6J-fnNbItC-sVrlPI0XubSkam-zTIk2bwlpVcLLOwAcnQ1OUGfbguhjL8JCGRFhzbSG4Scj7PjtNsphY2o_AQWE',
    category: 'Artistry'
  },
  {
    title: 'Twilight River Deck',
    subtitle: 'Private candle-lit dining on handcrafted teak wood platforms.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlFkzmzPJnhNZrwlYLEQ_mPQyRQMQEjwLV9KpeT0l-r-AZ_flLcGsND5dm8rSEyCLqnIz0_na0jrATVyuZOcKM0oPuW9jkuOZCac5PNH9djFO3FMKD433i09PAEsCSxRgG7PIKwdvz2KeyJ1bPGzU7eZUQV7ytEar34tLCYZ2T6mFrvwLavrx6581wI2gohp_eBwh3ns4jwLSoiNoj4QSBpf2ubFk7ikBJEqFdvsm5FRD1pbyyx4JFehpaiJ78rSaL6YFJS3Z7ju8',
    category: 'Atmosphere'
  }
];
