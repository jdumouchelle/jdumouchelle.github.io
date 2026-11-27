// Coffee data array
// Ordered newest to oldest — to add a new coffee, insert at the top with the next id number.
const coffees = [
    // ── ADD NEW COFFEES HERE (next id: coffee52) ──

    // ── 2026-11 ──
    {
        id: 'coffee51',
        name: 'BaoLian',
        fullName: 'Pulse N Pause - BaoLian 宝莲',
        roaster: 'Pulse N Pause Coffee',
        roasterUrl: 'https://pulsenpause.com/',
        image: 'coffee/26_11_pulsenpause_baolian.png',
        details: {
            'Tasting Notes': 'Peach, Lychee, Osmanthus, Oolong Tea',
            'Origin': 'China',
            'Region': 'Yunnan',
            'Producer': 'Yi Nian Yi Su Collective (Luo Yuan Chen)',
            'Varietal': 'Catimor',
            'Process': 'Yeast Fermentation Washed',
            'Altitude': '1,500-1,600 meters',
            'Roast': 'Light'
        }
    },
    {
        id: 'coffee50',
        name: 'Kerehaklu Lychee Niche',
        fullName: 'Brandywine - Kerehaklu Lychee Niche',
        roaster: 'Brandywine Coffee Roasters',
        roasterUrl: 'https://brandywinecoffeeroasters.com/',
        image: 'coffee/26_11_brandywine_kerehaklu.png',
        details: {
            'Tasting Notes': 'Vanilla, Floral, White Peach',
            'Origin': 'India',
            'Producer': 'Ajoy and Pranoy Thipaiah',
            'Farm': 'Kerehaklu',
            'Lot': 'Selection 10',
            'Process': 'Barrel Fermentation with Lychee Starter Culture'
        }
    },
    {
        id: 'coffee49',
        name: 'Finca Milan Melona',
        fullName: 'Hatch - Finca Milan Melona',
        roaster: 'Hatch Coffee',
        roasterUrl: 'https://hatchcrafted.com/',
        image: 'coffee/26_11_hatch_melona.png',
        details: {
            'Tasting Notes': 'Melona, Honeydew, Cantaloupe, Brown Sugar',
            'Origin': 'Colombia',
            'Farm': 'Finca Milan',
            'Producer': 'Julio Madrid and Andres Quinceno',
            'Varietal': 'Caturra',
            'Process': 'Nitrogen-Injected Bioreactor with Yeast and Watermelon Must'
        }
    },

    // ── 2026-10 ──
    {
        id: 'coffee48',
        name: 'Didier Pajoy Pink Bourbon',
        fullName: 'Subtext - Didier Pajoy Washed Pink Bourbon',
        roaster: 'Subtext Coffee',
        roasterUrl: 'https://www.subtext.coffee/',
        image: 'coffee/26_10_subtext_didier_pajoy.png',
        details: {
            'Tasting Notes': 'White Cherry, Yuzu, Floral',
            'Origin': 'Colombia',
            'Producer': 'Didier Pajoy',
            'Varietal': 'Pink Bourbon',
            'Process': 'Washed'
        }
    },
    {
        id: 'coffee47',
        name: 'Lucky Cherry',
        fullName: 'DAK - Lucky Cherry 7th Anniversary',
        roaster: 'DAK Coffee Roasters',
        roasterUrl: 'https://www.dakcoffeeroasters.com/',
        image: 'coffee/26_10_dak_lucky_cherry.png',
        details: {
            'Tasting Notes': 'Rum, Red Grapes, Blood Orange, Black Cherry',
            'Origin': 'Indonesia',
            'Region': 'Bali, Kintamani',
            'Producer': 'Kanggo / Heqa',
            'Varietal': 'Cobra',
            'Process': 'Nitrogen-Flushed Anaerobic Natural',
            'Altitude': '1,200-1,400 meters'
        }
    },
    {
        id: 'coffee46',
        name: 'Lychee Peach',
        fullName: 'Taith - Lychee Peach Castillo',
        roaster: 'Taith Coffee',
        roasterUrl: 'https://taithcoffee.com/',
        image: 'coffee/26_10_taith_lychee_peach.png',
        details: {
            'Tasting Notes': 'Peach, Lychee, Mango',
            'Origin': 'Colombia',
            'Producer': 'El Paraiso',
            'Varietal': 'Castillo',
            'Process': 'Washed Yeast Fermentation (Yellow Fruits)',
            'Altitude': '1,960 meters',
            'Roast': 'Light'
        }
    },
    {
        id: 'coffee45',
        name: 'Watermelon Co-Fermented',
        fullName: 'Sandbox - Watermelon Co-Fermented Castillo',
        roaster: 'Sandbox Coffee Roasters',
        roasterUrl: 'https://sandboxcoffee.de/',
        image: 'coffee/26_10_sandbox_watermelon.webp',
        details: {
            'Tasting Notes': 'Watermelon, Candy, Tropical Fruit',
            'Origin': 'Colombia',
            'Region': 'Huila',
            'Farm': 'Los Patios',
            'Varietal': 'Castillo',
            'Process': 'Co-Fermented (Watermelon)',
            'Altitude': '1,200-1,900 meters'
        }
    },
    {
        id: 'coffee44',
        name: 'Mango Tango',
        fullName: 'DAK - Mango Tango',
        roaster: 'DAK Coffee Roasters',
        roasterUrl: 'https://www.dakcoffeeroasters.com/',
        image: 'coffee/26_10_dak_mango_tango.png',
        details: {
            'Tasting Notes': 'Mango, Strawberry Candy, Mandarin',
            'Origin': 'Ethiopia',
            'Region': 'Gedeb, Gedeo',
            'Station': 'Danche',
            'Varietal': 'Heirloom',
            'Process': 'Natural',
            'Altitude': '2,000-2,300 meters'
        }
    },
    {
        id: 'coffee43',
        name: 'Copa de Oro',
        fullName: 'Subtext - Juan Jimenez Copa de Oro #4',
        roaster: 'Subtext Coffee',
        roasterUrl: 'https://www.subtext.coffee/',
        image: 'coffee/26_10_subtext_copa_de_oro.png',
        details: {
            'Tasting Notes': 'Blackcurrant, Peach Nectar, Strawberry',
            'Origin': 'Colombia',
            'Region': 'Huila',
            'Producer': 'Juan Jimenez Peña',
            'Varietal': 'Pink Bourbon',
            'Process': 'Washed',
            'Roast': 'Light'
        }
    },
    {
        id: 'coffee42',
        name: "Pu'er Bloom",
        fullName: "CoffeeNow - Pu'er Bloom Yunnan Las Flores",
        roaster: 'CoffeeNow',
        roasterUrl: 'https://coffeenow.today/',
        image: 'coffee/26_10_coffeenow_puer_bloom.jpg',
        details: {
            'Tasting Notes': 'Gardenia Jasmine, Osmanthus, Starfruit, Pear',
            'Origin': 'China',
            'Region': "Pu'er, Yunnan",
            'Varietal': 'Catimor',
            'Process': 'Yeast Fermentation Washed',
            'Altitude': '1,510 meters'
        }
    },
    {
        id: 'coffee41',
        name: 'China Qiu Po',
        fullName: 'Ethica - China Qiu Po Anaerobic Natural',
        roaster: 'Ethica Coffee Roasters',
        roasterUrl: 'https://ethica.coffee/',
        image: 'coffee/26_10_ethica_qiu_po.png',
        details: {
            'Tasting Notes': 'Dark Plum, Raisin, Red Wine',
            'Origin': 'China',
            'Region': 'Lincang, Yunnan',
            'Farm': 'Autumn Amber',
            'Varietal': 'Catimor',
            'Process': '48-hour Anaerobic Natural',
            'Altitude': '1,600 meters',
            'Roast': 'Light-Medium'
        }
    },
    // ── 2026-08 ──
    {
        id: 'coffee40',
        name: 'Contrast',
        fullName: 'Paradigm Spark - Seasonal Edition 003: Contrast',
        roaster: 'Paradigm Spark',
        roasterUrl: 'https://paradigmspark.com/',
        image: 'coffee/26_08_paradigm_contrast.png',
        details: {
            'Tasting Notes': 'Grape, Blackberry, Coconut-like Sweetness, Grapefruit Zest',
            'Origin': 'Colombia & Ethiopia',
            'Producers': 'Sebastián Ramírez & Tamiru Tadesse',
            'Varietal': 'Maragesha & JARC 74158',
            'Process': 'Washed + Natural Anaerobic Blend'
        }
    },
    {
        id: 'coffee39',
        name: 'Surf Jam',
        fullName: 'DAK - Surf Jam',
        roaster: 'DAK Coffee Roasters',
        roasterUrl: 'https://www.dakcoffeeroasters.com/',
        image: 'coffee/26_08_dak_surf_jam.png',
        details: {
            'Tasting Notes': 'Blackberry, Sweet Cherries, Dates',
            'Origin': 'Ethiopia',
            'Region': 'Gedeb',
            'Station': 'Chelchele',
            'Varietal': 'Heirloom',
            'Process': 'Natural'
        }
    },
    {
        id: 'coffee38',
        name: 'Dragonfruit Spritz',
        fullName: 'Native - Dragonfruit Spritz',
        roaster: 'Native Coffee Co.',
        roasterUrl: 'https://thenativecoffeecompany.com/',
        image: 'coffee/26_08_native_dragonfruit_spritz.png',
        details: {
            'Tasting Notes': 'Dragonfruit, Raspberry, Lychee, Rose Candy, Creamy',
            'Origin': 'Colombia',
            'Region': 'Piendamo, Cauca',
            'Farm': 'Finca El Paraiso',
            'Producer': 'Diego Bermudez',
            'Varietal': 'Castillo',
            'Process': 'Double Anaerobic Thermal Shock'
        }
    },
    {
        id: 'coffee37',
        name: 'Golden Hour',
        fullName: 'September - Golden Hour',
        roaster: 'September Coffee Co.',
        roasterUrl: 'https://september.coffee/',
        image: 'coffee/26_08_september_golden_hour.jpg',
        details: {
            'Tasting Notes': 'Peach, Fruit Smoothie, Lychee',
            'Origin': 'Colombia',
            'Region': 'Cauca',
            'Producer': 'Diego Bermudez',
            'Varietal': 'Castillo',
            'Process': 'Advanced Anaerobic Washed'
        }
    },

    // ── 2026-06 ──
    {
        id: 'coffee36',
        name: 'Ruronzi',
        fullName: 'Manhattan - Ruronzi',
        roaster: 'Manhattan Coffee Roasters',
        roasterUrl: 'https://manhattancoffeeroasters.com/',
        image: 'coffee/26_06_manhattan_ruronzi.png',
        details: {
            'Tasting Notes': 'Blueberry, Melon, Cherry',
            'Origin': 'Rwanda',
            'Region': 'Karongi',
            'Washing Station': 'Ruronzi',
            'Producer': 'Uzziel Habimana',
            'Varietal': 'Red Bourbon',
            'Process': 'Anaerobic Natural',
            'Altitude': '2,100 meters',
            'Roast': 'Light'
        }
    },
    {
        id: 'coffee35',
        name: 'Chorro Alto Orange Gesha',
        fullName: 'The Source - Chorro Alto Thermal Orange Gesha',
        roaster: 'The Source Coffee Roasters',
        roasterUrl: 'https://thesourcecoffee.co.uk/',
        image: 'coffee/26_06_source_chorro_alto_orange_gesha.png',
        details: {
            'Tasting Notes': 'Blood Orange, Yuzu, Mandarin',
            'Origin': 'Colombia',
            'Region': 'Huila',
            'Farm': 'Chorro Alto',
            'Producer': 'Luz Ángela Rojas',
            'Varietal': 'Orange Gesha',
            'Process': 'Thermal Shock',
            'Altitude': '1,600 - 1,850 meters'
        }
    },
    {
        id: 'coffee34',
        name: 'Quebraditas Sudan Rume',
        fullName: 'The Source - Quebraditas Natural (Sudan Rume)',
        roaster: 'The Source Coffee Roasters',
        roasterUrl: 'https://thesourcecoffee.co.uk/',
        image: 'coffee/26_06_source_quebraditas_sudan_rume.png',
        details: {
            'Tasting Notes': 'Apricot Jam, Mango, Peach',
            'Origin': 'Colombia',
            'Region': 'Huila',
            'Farm': 'Quebraditas',
            'Producer': 'Edinson Argote',
            'Varietal': 'Sudan Rume',
            'Process': 'Double Anaerobic Natural',
            'Altitude': '1,700 meters'
        }
    },
    {
        id: 'coffee33',
        name: 'La Negrita Red Geisha Natural',
        fullName: 'Hatch - La Negrita Red Geisha Natural',
        roaster: 'Hatch Coffee',
        roasterUrl: 'https://hatchcrafted.com/',
        image: 'coffee/26_06_negrita_natural.jpg',
        details: {
            'Tasting Notes': 'Gardenia, Grape, Blackberry, Nectarine, Beaujolais',
            'Producer': 'Mauricio Shattah',
            'Origin': 'Colombia',
            'Region': 'Tolima',
            'Farm': 'La Negrita',
            'Varietal': 'Red Geisha',
            'Process': 'Nitrogen Flushed Anaerobic Natural'
        }
    },
    {
        id: 'coffee32',
        name: 'La Negrita Red Geisha Semi-Washed',
        fullName: 'Hatch - La Negrita Red Geisha Semi-Washed',
        roaster: 'Hatch Coffee',
        roasterUrl: 'https://hatchcrafted.com/',
        image: 'coffee/26_06_negrita_semi_washed.jpg',
        details: {
            'Tasting Notes': 'Lilac, Hibiscus, Apple, White Peach, Nectar',
            'Producer': 'Mauricio Shattah',
            'Origin': 'Colombia',
            'Region': 'Tolima',
            'Farm': 'La Negrita',
            'Varietal': 'Red Geisha',
            'Process': 'Nitrogen Flushed Anaerobic Semi-Washed'
        }
    },
    {
        id: 'coffee31',
        name: 'Banko Gotiti',
        fullName: 'SEY - Banko Gotiti',
        roaster: 'SEY Coffee',
        roasterUrl: 'https://www.seycoffee.com/',
        image: 'coffee/26_06_sey_banko_gotiti.png',
        details: {
            'Tasting Notes': 'Peach Tea, Lemongrass, Wildflower Honey',
            'Origin': 'Ethiopia',
            'Region': 'Gedeb, Gedeo',
            'Washing Station': 'Banko Gotiti',
            'Producer': 'Smallholder farmers',
            'Varietal': 'Ethiopian Landrace',
            'Process': 'Washed',
            'Altitude': '2,180 meters'
        }
    },
    {
        id: 'coffee30',
        name: 'Echemo',
        fullName: 'Tim Wendelboe - Echemo',
        roaster: 'Tim Wendelboe',
        roasterUrl: 'https://www.timwendelboe.no/',
        image: 'coffee/26_06_tim_wendelboe_echemo.png',
        details: {
            'Tasting Notes': 'Floral, White Tea, Stone Fruits',
            'Origin': 'Ethiopia',
            'Region': 'Jimma',
            'Farm': 'Echemo',
            'Producer': 'Khalid Shifa',
            'Varietal': 'Heirloom',
            'Process': 'Washed',
            'Roast': 'Light'
        }
    },

    // ── 2026-04 ──
    {
        id: 'coffee29',
        name: 'I Want You Here',
        fullName: 'FUNK - I Want You Here',
        roaster: 'FUNK Coffee',
        roasterUrl: 'https://funk.coffee/',
        image: 'coffee/26_04_funk_i_want_you_here.png',
        details: {
            'Tasting Notes': 'Strawberry, Tamarind, Lime Leaf',
            'Origin': 'Indonesia',
            'Region': 'West Java',
            'Farm': 'Java Frinsa Estate',
            'Producer': 'Wildan Mustofa',
            'Varietal': 'Multiple varieties',
            'Process': 'Natural',
            'Altitude': '1,400 meters',
            'Roast': 'Medium-Light'
        }
    },
    {
        id: 'coffee28',
        name: 'Rootbeer Float',
        fullName: 'Luna Coffee - Rootbeer Float',
        roaster: 'Luna Coffee',
        roasterUrl: 'https://enjoylunacoffee.com/',
        image: 'coffee/26_04_luna_rootbeer_float.jpg',
        details: {
            'Tasting Notes': 'Chinotto, Key Lime, Cream',
            'Origin': 'Honduras',
            'Region': 'Santa Bárbara',
            'Producer': 'Grevil Sabillon',
            'Varietal': 'Parainema',
            'Process': 'Washed',
            'Roast': 'Light'
        }
    },
    {
        id: 'coffee27',
        name: 'Neon Milk',
        fullName: 'DAK - Neon Milk',
        roaster: 'DAK Coffee Roasters',
        roasterUrl: 'https://www.dakcoffeeroasters.com/',
        image: 'coffee/26_04_dak_neon_milk.png',
        details: {
            'Tasting Notes': 'Strawberry Milkshake, Hibiscus, White Sugar',
            'Origin': 'Colombia',
            'Region': 'Huila',
            'Producer': 'Henry Bonilla',
            'Varietal': 'Pink Bourbon',
            'Process': 'Washed',
            'Altitude': '1,750 meters',
            'Roast': 'Light'
        }
    },

    // ── 2026-03 ──
    {
        id: 'coffee26',
        name: 'Las Marias Geisha',
        fullName: 'Colombia - Las Marias Entre Montanas Geisha',
        roaster: 'Rogue Wave Coffee',
        roasterUrl: 'https://roguewavecoffee.ca/',
        image: 'coffee/26_03_rouge.png',
        details: {
            'Tasting Notes' : 'White plum, Jasmine, Orange, Pear, Honey, Lemongrass',
            'Origin': 'Colombia',
            'Farm': 'Las Marias',
            'Varietal': 'Geisha',
            'Process': 'Washed',
        }
    },
    {
        id: 'coffee25',
        name: 'Loverboy',
        fullName: 'Loverboy / Colombia',
        roaster: 'Rosso Coffee Roasters',
        roasterUrl: 'https://www.rossocoffeeroasters.com/',
        image: 'coffee/26_03_loverboy.png',
        details: {
            'Tasting Notes': 'Blackberry, Dark Chocolate, Red Wine',
            'Origin': 'Colombia',
            'Region' : 'Quindio',
            'Producer': 'Jairo Arcila',
            'Varietal': 'Castillo',
            'Process': 'Honey, Yeast & Passion Fruit Co-ferment'
        }
    },
    {
        id: 'coffee24',
        name: 'Janson Geisha Lot 411',
        fullName: 'Panama Janson Geisha Washed Lot 411',
        roaster: 'Rosso Coffee Roasters',
        roasterUrl: 'https://www.rossocoffeeroasters.com/',
        image: 'coffee/26_03_janson_geisha.png',
        details: {
            'Tasting Notes' : 'White Peach, Jasmine, Lemongrass, Honey',
            'Origin': 'Panama',
            'Region' : 'Volcán',
            'Producer': 'Janson Coffee Farm',
            'Varietal': 'Geisha',
            'Process': 'Washed',
        }
    },
    {
        id: 'coffee23',
        name: 'Kenya Gichathaini AA',
        fullName: 'Kenya Gichathaini AA',
        roaster: 'Leaves Coffee Roasters',
        roasterUrl: 'https://leavescoffee.jp/en',
        image: 'coffee/26_03_kenya_gichathaini.jpg',
        details: {
            'Tasting Notes': 'Pomelo, Blackberry, Hibiscus Tea, Sugar Cane',
            'Origin': 'Kenya',
            'Region': 'Nyeri',
            'Producer': 'Gichathaini Factory',
            'Varietal': 'Ruiru 11, SL28, SL34, Batian',
            'Process' : 'Washed',
            'Altitude': '1,600-1,900 masl',
        }
    },
    {
        id: 'coffee22',
        name: 'Honeysuckle Sorbet',
        fullName: 'September - Honeysuckle Sorbet',
        roaster: 'September Coffee Co.',
        roasterUrl: 'https://september.coffee/',
        image: 'coffee/26_03_honeysuckle_sorbet.jpg',
        details: {
            'Tasting Notes': 'Bergamot, Honeysuckle, Citrus',
            'Origin': 'Ethiopia',
            'Region': 'Sidama',
            'Producer' : 'Smallhold farmers',
            'Varietal': 'Heirloom',
            'Process': 'Anaerobic Washed',
        }
    },
    {
        id: 'coffee21',
        name: 'Strawberry Shortcake',
        fullName: 'September - Strawberry Shortcake',
        roaster: 'September Coffee Co.',
        roasterUrl: 'https://september.coffee/',
        image: 'coffee/26_03_strawberry_shortcake.jpg',
        details: {
            'Tasting Notes': 'Icing Sugar, Red Berries, Papaya',
            'Origin': 'Ethiopia',
            'Region': 'Sidama',
            'Producer': 'Basha Bekele',
            'Varietal': 'JARC 74158',
            'Process': 'Anaerobic Natural'
        }
    },

    // ── 2026-02 ──
    {
        id: 'coffee20',
        name: 'CGLE Cerro Azul',
        fullName: 'CGLE Cerro Azul - Geisha "Patascoy Hill"',
        roaster: 'Hatch Coffee',
        roasterUrl: 'https://hatchcrafted.com/',
        image: 'coffee/26_02_cgle_cerro_azul.jpg',
        details: {
            'Tasting Notes': 'Cherry, Grapefruit, Rum, Chocolate',
            'Producer': 'Rigoberto and Luis Eduardo Herrera',
            'Origin': 'Colombia',
            'Region': 'Valle del Cauca',
            'Farm': 'Cerro Azul',
            'Varietal': 'Geisha',
            'Note': 'CGLE Auction 2025 Rank #10'
        }
    },
    {
        id: 'coffee19',
        name: 'La Negrita Wush Wush Natural',
        fullName: 'Hatch - La Negrita Wush Wush Natural',
        roaster: 'Hatch Coffee',
        roasterUrl: 'https://hatchcrafted.com/',
        image: 'coffee/26_02_negrita.jpg',
        details: {
            'Tasting Notes': 'Melon, Muscat Grape, Pineapple, Honey, Riesling',
            'Producer': 'Mauricio Shattah',
            'Origin': 'Colombia',
            'Region': 'Tolima',
            'Farm': 'La Negrita',
            'Varietal': 'Wush Wush',
            'Process': 'Double Nitrogen Flushed Anaerobic Natural'
        }
    },
    {
        id: 'coffee18',
        name: 'Red Inverse',
        fullName: 'Red Inverse - Yunnan Tianhao Manor',
        roaster: 'COFFEENOW',
        roasterUrl: 'https://coffeenow.today/',
        image: 'coffee/26_02_red_inverse.jpg',
        details: {
            'Tasting Notes': 'Jackfruit, Honeydew Melon, Wine Aroma, Chocolate Liqueur',
            'Origin': 'China',
            'Region': 'Lancan, Puer, Yunnan',
            'Farm': 'Tianhao Manor',
            'Varietal': 'Catimor',
            'Process': 'Anaerobic Natural',
        }
    },
    {
        id: 'coffee17',
        name: 'Drift',
        fullName: 'Seasonal Edition 001 - Drift',
        roaster: 'Paradigm Spark',
        roasterUrl: 'https://paradigmspark.com/',
        image: 'coffee/26_02_drift.png',
        details: {
            'Tasting Notes': 'Mango, blackberry, chocolate',
            'Origin': 'Ethiopia and Columbia',
            'Producer': 'Bensa local producers and Frank Torres',
            'Varietal': 'Local varieties and Caturra',
            'Process': 'Natural + Extended Fermentation Blend',
        }
    },
    {
        id: 'coffee16',
        name: 'Black Moon',
        fullName: 'Black Moon - Chiroso',
        roaster: 'Monogram Coffee',
        roasterUrl: 'https://monogramcoffee.com/',
        image: 'coffee/26_02_black_moon.png',
        details: {
            'Tasting Notes': 'Grape, floral, orange',
            'Origin': 'Panama',
            'Region': 'Alto Quiel, Boquete, Chiriquí',
            'Farm': 'Black Moon Farm',
            'Varietal': 'Chiroso',
            'Process': 'Anaerobic Natural',
            'Altitude': '1,700-1,780 masl'
        }
    },
    // ── 2026-01 ──
    {
        id: 'coffee15',
        name: 'The New School - Lychee',
        fullName: 'The New School - Lychee',
        roaster: 'Black & White Coffee Roasters',
        roasterUrl: 'https://www.blackwhiteroasters.com/',
        image: 'coffee/26_01_new_school_lychee.jpg',
        details: {
            'Tasting Notes': 'Lychee soda, sweet lemon, milk chocolate',
            'Origin': 'Colombia & Ethiopia',
            'Varietal': 'Various',
            'Process': 'Washed & Co-ferment',
            'Roast': 'Medium'
        }
    },
    {
        id: 'coffee14',
        name: 'Peru David Flores',
        fullName: 'Peru David Flores, Washed Sidra',
        roaster: 'Subtext Coffee',
        roasterUrl: 'https://www.subtext.coffee/',
        image: 'coffee/26_01_peru_david_flores.png',
        details: {
            'Tasting Notes': 'Plum, persimmon, floral',
            'Producer': 'David Flores',
            'Origin': 'Peru',
            'Region': 'Cajamarca',
            'Varietal': 'Sidra',
            'Process': 'Washed',
            'Altitude': '1,850-1,900 masl'
        }
    },
    {
        id: 'coffee13',
        name: 'Every Little Thing',
        fullName: 'Every Little Thing',
        roaster: 'FUNK Coffee',
        roasterUrl: 'https://www.funk.coffee/',
        image: 'coffee/26_01_every_little_thing.png',
        details: {
            'Tasting Notes': 'Mango',
            'Producer': 'Sebastian Ramirez',
            'Origin': 'Colombia',
            'Region': 'Quindío',
            'Varietal': 'Pink Bourbon',
            'Process': 'Co-Ferment (Mango)',
            'Altitude': '1,750 meters',
            'Roast': 'Medium-Light'
        }
    },
    {
        id: 'coffee12',
        name: 'Orange Marmalade Decaf',
        fullName: 'Orange Marmalade Decaf',
        roaster: 'Colorfull Coffee',
        roasterUrl: 'https://www.colorfullcoffee.com/',
        image: 'coffee/26_01_orange_marmalade.jpg',
        details: {
            'Tasting Notes': 'Lemon, Orange Blossom, Marmalade',
            'Producer': 'Wilton Benitez',
            'Origin': 'Colombia',
            'Region': 'Cauca',
            'Varietal': 'Red Bourbon',
            'Process': 'Anaerobic Washed',
            'Altitude': '2,100 meters',
            'Roast': 'Medium-Light',
            'Caffeine': 'Decaffeinated'
        }
    },
    {
        id: 'coffee11',
        name: 'Red Honey',
        fullName: 'Red Honey',
        roaster: 'Escape Coffee',
        roasterUrl: 'https://escape.cafe/',
        image: 'coffee/26_01_red_honey.png',
        details: {
            'Tasting Notes': 'Rose Petal, Pomegranate, Cocoa, Cherry Jelly',
            'Origin': 'Ethiopia',
            'Region': 'Sidama',
            'Farm': 'Faficho Bombe',
            'Varietal': 'Heirloom + Landrace',
            'Process': 'Red Honey',
            'Altitude': '2,100-2,200 meters'
        }
    },
    // ── 2025-12 ──
    {
        id: 'coffee10',
        name: 'Clara Luz: Geisha',
        fullName: 'Clara Luz: Geisha',
        roaster: 'Phil & Sebastian',
        roasterUrl: 'https://philsebastian.com/',
        image: 'coffee/25_12_clara_luz.png',
        details: {
            'Tasting Notes': 'Froot Loops, Black Tea, Concord Grape',
            'Producer': 'Servio Gonzales',
            'Origin': 'Ecuador',
            'Region': 'Quilanga',
            'Varietal': 'Geisha',
            'Process': 'Anaerobic Natural',
            'Altitude': '1,700 meters',
            'Roast': 'Light'
        }
    },
    // ── 2025-11 ──
    {
        id: 'coffee9',
        name: 'Blueberry Cheesecake',
        fullName: 'Blueberry Cheesecake',
        roaster: 'Jindo Coffee',
        roasterUrl: 'https://cafejindo.ca/',
        image: 'coffee/25_11_blueberry_cheesecake.png',
        details: {
            'Tasting Notes': 'Blueberry compote, creamy acidity, fresh mint, graham crackers',
            'Origin': 'Ethiopia',
            'Region': 'Bensa',
            'Varietal': '74158 (Walega)',
            'Process': 'White Honey',
            'Altitude': '2,200+ masl',
            'Roast': 'Medium'
        }
    },
    {
        id: 'coffee8',
        name: 'Jack of Fruits',
        fullName: 'Jack of Fruits',
        roaster: 'Jindo Coffee',
        roasterUrl: 'https://cafejindo.ca/',
        image: 'coffee/25_11_jack_of_fruits.png',
        details: {
            'Origin': 'Indonesia',
            'Region': 'Lintong, Sumatra',
            'Varietal': 'Sigararutang, LiniS795, Andungsari',
            'Process': 'Giling Basah',
            'Altitude': '1,400 masl',
            'Roast': 'Medium'
        }
    },
    {
        id: 'coffee7',
        name: 'Raspberry Candy Filter',
        fullName: 'Raspberry Candy Filter',
        roaster: 'ONA Coffee',
        roasterUrl: 'https://onacoffee.com.au/',
        image: 'coffee/25_11_raspberry_candy.png',
        details: {
            'Tasting Notes': 'Raspberry Candy, Chocolate, Hibiscus',
            'Origin': 'Ethiopia',
            'Region': 'Multiple Regions',
            'Producer': 'Various Smallholders',
            'Varietal': 'Various',
            'Process': 'Blend',
            'Roast': 'Medium'
        }
    },
    {
        id: 'coffee6',
        name: 'Seoul Cinema',
        fullName: 'Seoul Cinema',
        roaster: 'Fritz Coffee',
        roasterUrl: 'https://www.fritzcoffeecompany.com/',
        image: 'coffee/25_11_seoul_cinema.jpg',
        details: {
            'Tasting Notes': 'Plum, Raspberry, Zest, Assam Tea, Sugar',
            'Origin': 'Ethiopia (70%), Costa Rica (30%)',
            'Process': 'Blend',
            'Roast': 'Medium'
        }
    },
    // ── 2025-09 ──
    {
        id: 'coffee5',
        name: 'Gisele Almeida',
        fullName: 'Gisele Almeida',
        roaster: 'Manhattan Coffee Roasters',
        roasterUrl: 'https://manhattancoffeeroasters.com/',
        image: 'coffee/25_09_gisele_almeida.png',
        details: {
            'Tasting Notes': 'Pineapple, Custard Apple, Yellow Jelly',
            'Producer': 'Gisele Almeida',
            'Origin': 'Brazil',
            'Region': 'Mata de Minas',
            'Farm': 'Sítio Almeida',
            'Varietal': 'Yellow Catuai',
            'Process': 'Pulped Natural',
            'Altitude': '600 masl'
        }
    },
    // ── 2025-08 ──
    {
        id: 'coffee4',
        name: 'Bekele Natural',
        fullName: 'Bekele Natural',
        roaster: 'Coffee Collective',
        roasterUrl: 'https://coffeecollective.dk/',
        image: 'coffee/25_08_bekele_natural.png',
        details: {
            'Tasting Notes': 'Red Strawberries, Wine Gums, Melon, Bergamot',
            'Producer': 'Bekele Karchara',
            'Origin': 'Ethiopia',
            'Region': 'Murago, Sidama',
            'Varietal': '74-158 Kurume',
            'Process': 'Natural',
            'Altitude': '2,200-2,350 masl'
        }
    },
    {
        id: 'coffee3',
        name: 'Micaela Jacinto',
        fullName: 'Guatemala Micaela Jacinto',
        roaster: 'Friedhats',
        roasterUrl: 'https://friedhats.com/',
        image: 'coffee/25_08_michaela_jacinto.png',
        details: {
            'Tasting Notes': 'Smarties, Orange Marmalade, Darjeeling Tea',
            'Producer': 'Micaela Jacinto',
            'Origin': 'Guatemala',
            'Region': 'Concepcion Huista, Huehuetenango',
            'Farm': 'Cacha\'pina',
            'Cooperative': 'El Sendero',
            'Varietal': 'Caturra, Bourbon',
            'Process': 'Washed',
            'Altitude': '1,700-1,750 masl'
        }
    },
    // ── 2025-07 ──
    {
        id: 'coffee2',
        name: 'Berry Blues',
        fullName: 'Berry Blues',
        roaster: 'DAK Coffee Roasters',
        roasterUrl: 'https://www.dakcoffeeroasters.com/',
        image: 'coffee/25_07_berry_blues.png',
        details: {
            'Tasting Notes': 'Blueberry, Purple Grape, Myrtle Liqueur, Cashew Butter',
            'Producer': 'Esayas Beriso',
            'Origin': 'Ethiopia',
            'Region': 'Guji',
            'Varietal': 'Heirloom',
            'Process': 'Shade-Dried Anaerobic Natural',
            'Altitude': '2,300 masl'
        }
    },
    {
        id: 'coffee1',
        name: 'Hazy Clafoutis',
        fullName: 'Hazy Clafoutis - Kenya',
        roaster: 'DAK Coffee Roasters',
        roasterUrl: 'https://www.dakcoffeeroasters.com/',
        image: 'coffee/25_07_hazy_clafoutis.png',
        details: {
            'Tasting Notes': 'Lavender, Black Cherry, Lemon',
            'Origin': 'Kenya',
            'Farm': 'Mtaro Estate',
            'Varietal': 'SL-28, SL-34, Ruiru11',
            'Process': 'Natural',
            'Altitude': '1,900 masl'
        }
    },
];

// Extract year from filename (format: YY_MM_name.ext)
function extractYearFromImage(imagePath) {
    const filename = imagePath.split('/').pop(); // Get filename
    const match = filename.match(/^(\d{2})_(\d{2})/); // Match YY_MM pattern
    if (match) {
        const year = parseInt(match[1]);
        return year >= 20 ? `20${year}` : `19${year}`; // Assume 20xx for years >= 20
    }
    return null;
}

// Group coffees by year based on filename
function groupCoffeesByYear() {
    const grouped = {};
    coffees.forEach(coffee => {
        const year = extractYearFromImage(coffee.image);
        if (year) {
            if (!grouped[year]) {
                grouped[year] = [];
            }
            grouped[year].push(coffee);
        }
    });
    return grouped;
}

// Generate a single coffee card
function generateCoffeeCard(coffee) {
    return `
        <div onclick="openCoffeeModal('${coffee.id}')" style="cursor: pointer; transition: transform 0.2s;">
            <img src="${coffee.image}"
                 alt="${coffee.fullName}"
                 style="width: 100%; height: auto; aspect-ratio: 3/4; object-fit: cover; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.12); transition: transform 0.2s;"
                 onmouseover="this.style.transform='scale(1.05)'"
                 onmouseout="this.style.transform='scale(1)'">
            <div style="margin-top: 12px; text-align: center;">
                <div style="font-weight: 600; color: #1a1a1a; margin-bottom: 4px;">${coffee.name}</div>
                <div style="font-size: 0.9em; color: #666;">${coffee.roaster}</div>
            </div>
        </div>
    `;
}

// Generate all coffee cards organized by year
function generateCoffeeGrid() {
    const groupedByYear = groupCoffeesByYear();
    let html = '';

    // Sort years in descending order (newest first)
    const years = Object.keys(groupedByYear).sort((a, b) => b - a);

    years.forEach((year, index) => {
        // Add spacing between year sections (except for the first one)
        const topMargin = index === 0 ? '0px' : '50px';

        html += `
            <div style="margin-top: ${topMargin};">
                <h3 style="margin-bottom: 25px; color: #1a1a1a; font-size: 1.8em; border-bottom: 2px solid #8B4513; padding-bottom: 8px; display: inline-block;">${year}</h3>
                <div class="coffee-year-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: 30px;">
                    ${groupedByYear[year].map(coffee => generateCoffeeCard(coffee)).join('')}
                </div>
            </div>
        `;
    });

    return html;
}

// Generate a single coffee modal
function generateCoffeeModal(coffee) {
    const detailsHTML = Object.entries(coffee.details).map(([key, value]) => {
        // Special handling for roaster to make it a link
        if (key === 'Roaster') {
            return '';  // Skip roaster in details since it's handled separately
        }
        return `
            <div style="margin-bottom: 12px;">
                <strong style="color: #1a1a1a;">${key}:</strong> ${value}
            </div>
        `;
    }).join('');

    return `
        <div id="${coffee.id}Modal" style="display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.7); overflow: auto;">
            <div style="position: relative; background-color: #fffdf7; margin: 5% auto; padding: 0; width: 90%; max-width: 700px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);">
                <span onclick="closeCoffeeModal('${coffee.id}')" style="position: absolute; right: 20px; top: 15px; color: #999; font-size: 28px; font-weight: bold; cursor: pointer; z-index: 1001;">&times;</span>

                <div style="padding: 40px;">
                    <h3 style="margin-top: 0; margin-bottom: 25px; color: #1a1a1a; font-size: 1.5em;">${coffee.fullName}</h3>

                    <div style="display: flex; gap: 30px; align-items: flex-start; flex-wrap: wrap;">
                        <div style="flex: 0 0 200px;">
                            <img src="${coffee.image}"
                                 alt="${coffee.fullName}"
                                 style="width: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.12);">
                        </div>

                        <div style="flex: 1; min-width: 250px;">
                            ${detailsHTML}
                            <div style="margin-bottom: 12px;">
                                <strong style="color: #1a1a1a;">Roaster:</strong> <a href="${coffee.roasterUrl}" target="_blank" style="color: #2563eb; text-decoration: none;">${coffee.roaster}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Generate all coffee modals
function generateCoffeeModals() {
    return coffees.map(coffee => generateCoffeeModal(coffee)).join('\n');
}

// Wait for DOM to be ready, then load coffee content
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadCoffeeContent);
} else {
    loadCoffeeContent();
}

function loadCoffeeContent() {
    // Insert coffee grid
    const coffeeGridContainer = document.querySelector('.coffee-grid-container');
    if (coffeeGridContainer) {
        coffeeGridContainer.innerHTML = generateCoffeeGrid();
    }

    // Insert coffee modals - find the misc content div
    const miscContent = document.querySelector('#misc .content');
    if (miscContent) {
        // Find the comment that marks where modals should go
        const modalsHTML = generateCoffeeModals();
        miscContent.insertAdjacentHTML('beforeend', modalsHTML);
    }
}
