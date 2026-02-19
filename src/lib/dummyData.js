export const dummyCategories = [
    { id: 1, name: 'Desi Ghee Specials', name_hi: 'देसी घी की मिठाई', slug: 'desi-ghee', image: '/images/ghee.webp' },
    { id: 2, name: 'Dry Fruit Sweets', name_hi: 'ड्राई फ्रूट्स', slug: 'dry-fruits', image: '/images/dry.webp' },
    { id: 3, name: 'Milk Sweets', name_hi: 'दूध की मिठाई', slug: 'milk-sweets', image: '/images/milkitems.webp' },
    { id: 4, name: 'Snacks & Namkeen', name_hi: 'नमकीन और स्नैक्स', slug: 'namkeen', image: '/images/namkeen.webp' },
    { id: 5, name: 'Luxury Gifting', name_hi: 'उपहार', slug: 'gifting', image: '/images/gifts.webp' },
  ];
  
  export const dummyProducts = [
    // DRY FRUITS (10 Items)
    { id: 1, name: 'Premium Kaju Katli', category: 'dry-fruits', prices: { g250: 250, g500: 500, g1000: 1000 }, images: ['/images/kajukatli.webp'], description: 'Made with premium Goan cashews.', is_featured: true, in_stock: true, badge: 'bestseller' },
    { id: 2, name: 'Kaju Pista Roll', category: 'dry-fruits', prices: { g250: 300, g500: 600, g1000: 1200 }, images: ['/images/kajubarfi.webp'], description: 'Cashew roll stuffed with pistachios.', is_featured: true, in_stock: true, badge: 'premium' },
    { id: 3, name: 'Anjeer King', category: 'dry-fruits', prices: { g250: 350, g500: 700, g1000: 1400 }, images: ['/images/anjeer.webp'], description: 'Sugar-free fig and nut rolls.', is_featured: false, in_stock: true },
    { id: 4, name: 'Badam Halwa', category: 'dry-fruits', prices: { g250: 350, g500: 700, g1000: 1400 }, images: ['/images/badaam.webp'], description: 'Rich almond fudge with saffron.', is_featured: false, in_stock: true },
    { id: 5, name: 'Kaju Kesar Barfi', category: 'dry-fruits', prices: { g250: 270, g500: 540, g1000: 1080 }, images: ['/images/kaju_kesar_barfi.jpg'], description: 'Cashew fudge infused with saffron.', is_featured: false, in_stock: true },
    { id: 6, name: 'Pista Launj', category: 'dry-fruits', prices: { g250: 400, g500: 800, g1000: 1600 }, images: ['/images/pista_launj.jpg'], description: 'Pure pistachio delicacy.', is_featured: false, in_stock: true, badge: 'premium' },
    { id: 7, name: 'Badam Bhog', category: 'dry-fruits', prices: { g250: 320, g500: 640, g1000: 1280 }, images: ['/images/badam_bhog.jpg'], description: 'Almond-based royal sweet.', is_featured: false, in_stock: true },
    { id: 8, name: 'Dry Fruit Ladoo', category: 'dry-fruits', prices: { g250: 350, g500: 700, g1000: 1400 }, images: ['/images/dry_fruit_ladoo.jpg'], description: 'Healthy sugar-free nut ladoos.', is_featured: false, in_stock: true },
    { id: 9, name: 'Kaju Kalash', category: 'dry-fruits', prices: { g250: 350, g500: 700, g1000: 1400 }, images: ['/images/kaju_kalash.jpg'], description: 'Cashew pots filled with dry fruits.', is_featured: false, in_stock: true },
    { id: 10, name: 'Anjeer Pizza', category: 'dry-fruits', prices: { g250: 380, g500: 760, g1000: 1520 }, images: ['/images/anjeer_pizza.jpg'], description: 'Creative fig and nut disc.', is_featured: false, in_stock: true },
  
    // DESI GHEE (10 Items)
    { id: 11, name: 'Motichoor Ladoo', category: 'desi-ghee', prices: { g250: 160, g500: 320, g1000: 640 }, images: ['/images/motichoor.webp'], description: 'Fine boondi in pure desi ghee.', is_featured: true, in_stock: true, badge: 'bestseller' },
    { id: 12, name: 'Besan Ladoo', category: 'desi-ghee', prices: { g250: 160, g500: 320, g1000: 640 }, images: ['/images/besan_ladoo.jpg'], description: 'Roasted gram flour ladoos.', is_featured: false, in_stock: true },
    { id: 13, name: 'Ghee Soan Papdi', category: 'desi-ghee', prices: { g250: 150, g500: 300, g1000: 600 }, images: ['/images/soan_papdi.jpg'], description: 'Flaky melt-in-mouth sweet.', is_featured: false, in_stock: true },
    { id: 14, name: 'Balushahi', category: 'desi-ghee', prices: { g250: 140, g500: 280, g1000: 560 }, images: ['/images/balushahi.jpg'], description: 'Traditional flaky syrup sweet.', is_featured: false, in_stock: true },
    { id: 15, name: 'Moong Dal Halwa', category: 'desi-ghee', prices: { g250: 180, g500: 360, g1000: 720 }, images: ['/images/moonghalwa.webp'], description: 'Rich winter special halwa.', is_featured: true, in_stock: true, badge: 'seasonal' },
    { id: 16, name: 'Atta Ladoo (Pinni)', category: 'desi-ghee', prices: { g250: 170, g500: 340, g1000: 680 }, images: ['/images/pinni.jpg'], description: 'Wheat and edible gum ladoos.', is_featured: false, in_stock: true },
    { id: 17, name: 'Patisa', category: 'desi-ghee', prices: { g250: 150, g500: 300, g1000: 600 }, images: ['/images/patisa.jpg'], description: 'Dense, rich flaky sweet.', is_featured: false, in_stock: true },
    { id: 18, name: 'Gond Ladoo', category: 'desi-ghee', prices: { g250: 200, g500: 400, g1000: 800 }, images: ['/images/gond_ladoo.jpg'], description: 'Healthy edible gum and nut ladoo.', is_featured: false, in_stock: true },
    { id: 19, name: 'Dodha Barfi', category: 'desi-ghee', prices: { g250: 180, g500: 360, g1000: 720 }, images: ['/images/dodha_barfi.jpg'], description: 'Fudgy milk and wheat sweet.', is_featured: false, in_stock: true },
    { id: 20, name: 'Gujiya (Festive)', category: 'desi-ghee', prices: { g250: 180, g500: 360, g1000: 720 }, images: ['/images/gujiya.jpg'], description: 'Khoya stuffed fried pastry.', is_featured: false, in_stock: true },
  
    // MILK SWEETS (10 Items)
    { id: 21, name: 'Special Milk Cake', category: 'milk-sweets', prices: { g250: 180, g500: 360, g1000: 720 }, images: ['/images/milkcake.webp'], description: 'Grainy caramel milk sweet.', is_featured: true, in_stock: true, badge: 'bestseller' },
    { id: 22, name: 'Sponge Rasgulla', category: 'milk-sweets', prices: { g250: 100, g500: 200, g1000: 400 }, images: ['/images/rasgulla.webp'], description: 'Spongy chenna in light syrup.', is_featured: true, in_stock: true },
    { id: 23, name: 'Gulab Jamun', category: 'milk-sweets', prices: { g250: 120, g500: 240, g1000: 480 }, images: ['/images/gulab_jamun.jpg'], description: 'Soft khoya dumplings in syrup.', is_featured: false, in_stock: true },
    { id: 24, name: 'Rasmalai', category: 'milk-sweets', prices: { g250: 150, g500: 300, g1000: 600 }, images: ['/images/rasmalai.webp'], description: 'Chenna discs in saffron milk.', is_featured: true, in_stock: true, badge: 'premium' },
    { id: 25, name: 'Kesar Peda', category: 'milk-sweets', prices: { g250: 160, g500: 320, g1000: 640 }, images: ['/images/kesar_peda.jpg'], description: 'Saffron infused milk fudge.', is_featured: false, in_stock: true },
    { id: 26, name: 'Mathura Peda', category: 'milk-sweets', prices: { g250: 150, g500: 300, g1000: 600 }, images: ['/images/mathura_peda.jpg'], description: 'Caramelized roasted milk fudge.', is_featured: false, in_stock: true },
    { id: 27, name: 'Kalakand', category: 'milk-sweets', prices: { g250: 170, g500: 340, g1000: 680 }, images: ['/images/kalakand.jpg'], description: 'Soft and moist milk sweet.', is_featured: false, in_stock: true },
    { id: 28, name: 'Malai Chop', category: 'milk-sweets', prices: { g250: 140, g500: 280, g1000: 560 }, images: ['/images/malai_chop.jpg'], description: 'Chenna sandwich with cream.', is_featured: false, in_stock: true },
    { id: 29, name: 'Cham Cham', category: 'milk-sweets', prices: { g250: 130, g500: 260, g1000: 520 }, images: ['/images/cham_cham.jpg'], description: 'Traditional Bengali sweet.', is_featured: false, in_stock: true },
    { id: 30, name: 'Rabri', category: 'milk-sweets', prices: { g250: 160, g500: 320, g1000: 640 }, images: ['/images/rabri.jpg'], description: 'Thickened sweetened milk.', is_featured: false, in_stock: true },
  
    // NAMKEEN & SNACKS (10 Items)
    { id: 31, name: 'Khasta Kachori', category: 'namkeen', prices: { g250: 60, g500: 120, g1000: 240 }, images: ['/images/khasta.webp'], description: 'Crispy lentil stuffed pastry.', is_featured: true, in_stock: true, badge: 'bestseller' },
    { id: 32, name: 'Punjabi Samosa', category: 'namkeen', prices: { g250: 60, g500: 120, g1000: 240 }, images: ['/images/punjabisamosa.webp'], description: 'Spicy potato stuffed fried pastry.', is_featured: true, in_stock: true },
    { id: 33, name: 'Bikaneri Mixture', category: 'namkeen', prices: { g250: 80, g500: 160, g1000: 320 }, images: ['/images/bikaneri_mix.jpg'], description: 'Classic spicy namkeen.', is_featured: false, in_stock: true },
    { id: 34, name: 'Khatta Meetha', category: 'namkeen', prices: { g250: 80, g500: 160, g1000: 320 }, images: ['/images/khatta_meetha.jpg'], description: 'Sweet and sour mixture.', is_featured: false, in_stock: true },
    { id: 35, name: 'Navratan Mix', category: 'namkeen', prices: { g250: 90, g500: 180, g1000: 360 }, images: ['/images/navratan.jpg'], description: 'Premium nut and lentil mix.', is_featured: false, in_stock: true },
    { id: 36, name: 'Mathri', category: 'namkeen', prices: { g250: 70, g500: 140, g1000: 280 }, images: ['/images/mathri.jpg'], description: 'Crispy savory biscuits.', is_featured: false, in_stock: true },
    { id: 37, name: 'Aloo Bhujia', category: 'namkeen', prices: { g250: 80, g500: 160, g1000: 320 }, images: ['/images/aloo_bhujia.jpg'], description: 'Spicy potato noodles.', is_featured: false, in_stock: true },
    { id: 38, name: 'Paneer Pakoda', category: 'namkeen', prices: { g250: 100, g500: 200, g1000: 400 }, images: ['/images/paneer_pakoda.jpg'], description: 'Fried cottage cheese fritters.', is_featured: false, in_stock: true },
    { id: 39, name: 'Khaman Dhokla', category: 'namkeen', prices: { g250: 80, g500: 160, g1000: 320 }, images: ['/images/dhokla.jpg'], description: 'Steamed gram flour cake.', is_featured: false, in_stock: true },
    { id: 40, name: 'Mini Samosa (Dry)', category: 'namkeen', prices: { g250: 100, g500: 200, g1000: 400 }, images: ['/images/mini_samosa.jpg'], description: 'Bite-sized dry masala samosas.', is_featured: false, in_stock: true },
  
    // LUXURY GIFTING (4 Items)
    { id: 41, name: 'The Royal Hamper', category: 'gifting', prices: { g250: 1500, g500: 2500, g1000: 4500 }, images: ['/images/hamper1.webp'], description: 'Premium assortment in gold box.', is_featured: true, in_stock: true, badge: 'premium' },
    { id: 42, name: 'Classic Festival Box', category: 'gifting', prices: { g250: 800, g500: 1500, g1000: 2800 }, images: ['/images/festival_box.jpg'], description: 'Mix of traditional sweets.', is_featured: false, in_stock: true },
    { id: 43, name: 'Corporate Namkeen Hamper', category: 'gifting', prices: { g250: 500, g500: 900, g1000: 1600 }, images: ['/images/corporate_hamper.jpg'], description: 'Roasted nuts and premium snacks.', is_featured: false, in_stock: true },
    { id: 44, name: 'Silver Platter', category: 'gifting', prices: { g250: 2000, g500: 3500, g1000: 6000 }, images: ['/images/silver_platter.jpg'], description: 'Ultimate luxury gifting tray.', is_featured: false, in_stock: true, badge: 'premium' },
  ];