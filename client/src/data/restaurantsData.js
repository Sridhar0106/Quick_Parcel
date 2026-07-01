const I = {
  hotel: '/hotel-images/traditional_hotel_front.png',
  biryani: '/hotel-images/nonveg_restaurant_exterior.png',
  idli: '/hotel-images/traditional_hotel_front.png',
  dosa: '/hotel-images/veg_restaurant_interior.png',
  chinese: '/hotel-images/local_mess_front.png',
  parotta: '/hotel-images/local_mess_front.png',
  sweets: '/hotel-images/sweets_shop_front.png',
  meals: '/hotel-images/traditional_hotel_front.png',
  curry: '/hotel-images/nonveg_restaurant_interior.png',
  veg: '/hotel-images/veg_restaurant_interior.png',
  chicken: '/hotel-images/nonveg_restaurant_exterior.png',
  cafe: '/hotel-images/cafe_interior.png',
};

// Helper to build restaurant object
const r = (id, name, cuisine, rating, time, img, tags, city, area, lat, lng, open, close, min, p2) => ({
  id, name, cuisine, rating, deliveryTime: time, image: img, tags,
  city, area, lat, lng, openTime: open, closeTime: close, minOrder: min, priceForTwo: p2
});

export const RESTAURANTS = [
  // ── COIMBATORE ──
  r('r1',  'Annapoorna Hotel',          'South Indian, Veg Meals, Tiffin',   4.6, '20-30 min', I.idli,    ['Idli','Meals','Pure Veg'],     'Coimbatore','Gandhipuram',   11.0169,76.9558,'06:00','22:00', 60, 200),
  r('r2',  'Hotel Junior Kuppanna',     'Non-Veg, Meals, Biryani',           4.7, '25-35 min', I.curry,   ['Meals','Mutton','Chicken'],    'Coimbatore','RS Puram',      11.0073,76.9567,'07:00','22:30',100, 350),
  r('r3',  'Sree Annapoorna',           'Pure Veg, Sweets, Tiffin',          4.8, '20-30 min', I.veg,     ['Pure Veg','Sweets','Dosa'],    'Coimbatore','Town Hall Rd',  11.0150,76.9600,'05:30','21:30', 50, 180),
  r('r4',  'Hotel RR Tiffin',           'Tiffin, Parotta, Egg',              4.3, '25-35 min', I.parotta, ['Parotta','Egg','Fast Food'],   'Coimbatore','Saibaba Colony',11.0050,76.9680,'06:00','23:00', 60, 200),
  r('r5',  'Annur Gowri Mess',          'South Indian, Biryani, Non-Veg',    4.5, '30-40 min', I.hotel,   ['Biryani','Meals','Non-Veg'],   'Coimbatore','Annur',         11.2400,77.1050,'06:00','22:00',100, 350),
  r('r6',  'Hotel Navaratna',           'North Indian, Tandoor, Curries',    4.2, '30-45 min', I.curry,   ['North Indian','Tandoor'],      'Coimbatore','Avinashi Rd',   11.0300,77.0200,'11:00','23:00',150, 500),
  r('r7',  'Karumathampatti Mess',      'Non-Veg, Kuzhambu, Meals',          4.4, '30-40 min', I.meals,   ['Kuzhambu','Meals','Local'],    'Coimbatore','Karumathampatti',11.0795,77.0556,'07:00','21:00', 80, 280),
  r('r8',  'Sangeetha Restaurant (CBE)','Pure Veg, South Indian, Chaat',     4.5, '20-30 min', I.dosa,    ['Pure Veg','Chaat','Dosa'],     'Coimbatore','Peelamedu',     11.0200,77.0300,'07:00','22:00', 80, 250),

  // ── ERODE ──
  r('r9',  'Hotel Jayaram',             'South Indian, Meals, Non-Veg',      4.5, '25-35 min', I.meals,   ['Meals','Chicken','Local'],     'Erode','Erode Town',         11.3430,77.7150,'07:00','22:00', 80, 280),
  r('r10', 'Junior Kuppanna (Erode)',   'Non-Veg, Biryani, Kuzhambu',        4.6, '30-40 min', I.curry,   ['Biryani','Non-Veg','Meals'],   'Erode','Perundurai Road',    11.3410,77.7172,'07:00','22:30',100, 350),
  r('r11', 'Komarapalayam Mess',        'Kuzhambu, Parotta, Egg',            4.3, '25-35 min', I.parotta, ['Parotta','Egg','Local Mess'],  'Erode','Komarapalayam',      11.4467,77.6960,'06:00','23:00', 60, 220),
  r('r12', 'Pallipalayam Chicken Fry',  'Chicken Fry, Non-Veg Specials',     4.7, '20-30 min', I.chicken, ['Chicken Fry','Non-Veg','Spicy'],'Erode','Pallipalayam',      11.4819,77.7383,'10:00','22:00', 80, 300),
  r('r13', 'Bhavani Kadai',             'Parotta, Kothu, Egg, Biryani',      4.2, '25-35 min', I.parotta, ['Parotta','Kothu','Biryani'],   'Erode','Bhavani',            11.4473,77.6838,'07:00','23:00', 70, 240),

  // ── CHENNAI ──
  r('r14', 'Saravana Bhavan (T.Nagar)', 'Pure Veg, South Indian, Sweets',    4.8, '30-45 min', I.idli,    ['Pure Veg','Idli','Sweets'],    'Chennai','T. Nagar',         13.0418,80.2341,'06:00','22:00', 80, 300),
  r('r15', 'Buhari Hotel',              'Non-Veg, Biryani, Mughlai',         4.5, '30-40 min', I.biryani, ['Biryani','Mughlai','Chicken'], 'Chennai','Anna Salai',       13.0600,80.2520,'11:00','23:00',150, 550),
  r('r16', 'Anjappar Chettinad',        'Chettinad, Non-Veg, Spicy',         4.6, '35-50 min', I.curry,   ['Chettinad','Spicy','Non-Veg'], 'Chennai','Egmore',           13.0732,80.2609,'11:00','23:00',200, 600),
  r('r17', 'Murugan Idli Shop (Chennai)','Idli, Dosa, Tiffin',              4.7, '20-30 min', I.idli,    ['Idli','Dosa','Pure Veg'],     'Chennai','T. Nagar',         13.0420,80.2350,'05:30','22:00', 60, 200),
  r('r18', 'Hotel Palmgrove',           'South Indian, Buffet, Meals',       4.4, '35-50 min', I.meals,   ['Buffet','Meals','South Indian'],'Chennai','Nungambakkam',    13.0600,80.2480,'07:00','22:00',200, 700),
  r('r19', 'Chennai Biriyani Center',   'Biryani, Curries, Non-Veg',         4.3, '30-50 min', I.biryani, ['Biryani','Chicken','Non-Veg'], 'Chennai','Vadapalani',       13.0531,80.2114,'11:00','23:00',180, 500),
  r('r20', 'Sangeetha (Adyar)',         'Pure Veg, South Indian, Chaats',    4.5, '25-35 min', I.dosa,    ['Pure Veg','Chaat','Dosa'],     'Chennai','Adyar',            13.0012,80.2565,'07:00','22:00', 80, 250),

  // ── MADURAI ──
  r('r21', 'Murugan Idli Shop (Madurai)','Idli, Dosa, Tiffin',             4.8, '20-30 min', I.idli,    ['Idli','Dosa','Pure Veg'],     'Madurai','Town',              9.9195,78.1193,'05:30','22:00', 60, 180),
  r('r22', 'Amma Mess Madurai',          'Non-Veg Meals, Kuzhambu',         4.6, '25-35 min', I.meals,   ['Meals','Kuzhambu','Non-Veg'], 'Madurai','Villapuram',        9.9350,78.1100,'07:00','22:00', 80, 280),
  r('r23', 'Hotel Surya',                'Veg & Non-Veg, Meals, Biryani',   4.4, '30-40 min', I.hotel,   ['Meals','Biryani','Multi'],    'Madurai','Anna Nagar',        9.9252,78.1198,'06:00','22:30',100, 350),
  r('r24', 'Junior Kuppanna (Madurai)',  'Non-Veg, Kuzhambu, Biryani',      4.7, '25-35 min', I.curry,   ['Non-Veg','Biryani','Local'],  'Madurai','Pasumalai',         9.9000,78.1050,'07:00','22:00',100, 380),
  r('r25', 'Kalai Arasi Restaurant',     'South Indian, Parotta, Egg',      4.3, '25-35 min', I.parotta, ['Parotta','Egg','South Indian'],'Madurai','Melur Road',       9.9400,78.1300,'06:00','23:00', 70, 250),

  // ── SALEM ──
  r('r26', 'Hotel KK Salem',            'South Indian, Meals, Biryani',     4.5, '25-35 min', I.meals,   ['Meals','Biryani','Non-Veg'],  'Salem','Shevapet',           11.6644,78.1460,'07:00','22:00',100, 320),
  r('r27', 'Pandian Biryani',           'Biryani, Chicken, Mutton',         4.4, '30-45 min', I.biryani, ['Biryani','Chicken','Mutton'], 'Salem','Alagapuram',         11.6500,78.1600,'10:00','22:00',120, 350),
  r('r28', 'Hotel Brindavan Salem',     'Pure Veg, Tiffin, Sweets',         4.6, '20-30 min', I.veg,     ['Pure Veg','Tiffin','Sweets'], 'Salem','Town',               11.6700,78.1500,'06:00','21:30', 60, 200),
  r('r29', 'Yercaud Hills Restaurant',  'Multi-Cuisine, Veg, Non-Veg',      4.3, '35-50 min', I.hotel,   ['Multi-Cuisine','Hills'],      'Salem','Yercaud',            11.7754,78.2078,'08:00','22:00',150, 500),

  // ── TIRUPPUR ──
  r('r30', 'Kongu Nadu Kitchen',        'Kongu Style, Kuzhambu, Biryani',   4.5, '25-40 min', I.meals,   ['Kongu','Kuzhambu','Authentic'],'Tiruppur','Avinashi Road',  11.1085,77.3411,'07:00','22:30',100, 380),
  r('r31', 'Avinashi Mess',             'Parotta, Kuzhambu, Egg',           4.3, '20-30 min', I.parotta, ['Parotta','Kuzhambu','Local'], 'Tiruppur','Avinashi',        11.1947,77.2739,'06:00','23:00', 60, 220),
  r('r32', 'Hotel Saradharam Tiruppur', 'Veg, South Indian, Meals',         4.6, '20-30 min', I.idli,    ['Pure Veg','Meals','Tiffin'],  'Tiruppur','Palladam Road',   11.1050,77.3400,'06:00','21:30', 70, 220),

  // ── TRICHY ──
  r('r33', 'Hotel Ajantha Trichy',      'South Indian, Meals, Biryani',     4.4, '25-35 min', I.hotel,   ['Meals','Biryani','Multi'],    'Trichy','Cantonment',        10.8050,78.6860,'07:00','22:30',100, 350),
  r('r34', 'Vasantha Bhavan Trichy',    'Pure Veg, Tiffin, Sweets',         4.6, '20-30 min', I.veg,     ['Pure Veg','Tiffin','Sweets'], 'Trichy','Srirangam',         10.8640,78.6930,'06:00','21:00', 60, 200),
  r('r35', 'Junior Kuppanna (Trichy)',  'Non-Veg, Kuzhambu, Biryani',       4.7, '30-40 min', I.curry,   ['Non-Veg','Biryani','Kuzhambu'],'Trichy','Thillai Nagar',   10.7950,78.7200,'07:00','22:30',100, 380),

  // ── TIRUNELVELI ──
  r('r36', 'Tirunelveli Halwa House',   'Halwa, Sweets, Snacks',            4.9, '35-50 min', I.sweets,  ['Halwa','Sweets','Famous'],    'Tirunelveli','Palayamkottai', 8.7139,77.7567,'08:00','21:00',100, 300),
  r('r37', 'Arasan Hotel TN',           'South Indian, Non-Veg, Parotta',   4.5, '25-35 min', I.parotta, ['Parotta','Non-Veg','Meals'],  'Tirunelveli','Town',          8.7300,77.7400,'07:00','22:00', 80, 280),
  r('r38', 'Nellai Meals Corner',       'Traditional TN Meals, Kuzhambu',   4.4, '25-35 min', I.meals,   ['Meals','Traditional','Local'],'Tirunelveli','Melapalayam',   8.7200,77.7500,'07:00','21:30', 70, 250),

  // ── NAMAKKAL ──
  r('r39', 'Rasipuram Hotel Kumaran',   'Meals, Tiffin, Parotta',           4.3, '25-35 min', I.meals,   ['Meals','Parotta','Local'],    'Namakkal','Rasipuram',       11.4611,78.1780,'06:00','22:00', 70, 240),
  r('r40', 'Hotel Karthik Namakkal',    'South Indian, Biryani, Non-Veg',   4.4, '30-40 min', I.hotel,   ['Biryani','Non-Veg','Meals'],  'Namakkal','Town',            11.2190,78.1676,'07:00','22:00',100, 320),

  // ── VELLORE ──
  r('r41', 'Hotel Darling Vellore',     'South Indian, Biryani, Snacks',    4.3, '30-40 min', I.hotel,   ['Biryani','Snacks','South Indian'],'Vellore','Katpadi Rd',  12.9165,79.1325,'07:00','22:00',100, 320),
  r('r42', 'Saravana Bhavan (Vellore)', 'Pure Veg, Tiffin, South Indian',   4.7, '20-30 min', I.idli,    ['Pure Veg','Idli','Dosa'],     'Vellore','Gandhi Road',      12.9200,79.1400,'06:00','22:00', 70, 220),

  // ── COIMBATORE (more) ──
  r('r43', 'Hotel Vels CBE',            'Biryani, Non-Veg, Parotta',        4.4, '25-35 min', I.biryani, ['Biryani','Parotta','Non-Veg'],'Coimbatore','Ukkadam',      11.0020,76.9500,'10:00','22:30',100, 360),
  r('r44', 'Sulur Mess',                'Local Kuzhambu, Parotta, Egg',     4.3, '20-30 min', I.parotta, ['Kuzhambu','Egg','Local'],     'Coimbatore','Sulur',         11.0271,77.1378,'06:00','22:30', 60, 220),

  // ── HOSUR ──
  r('r45', 'Hosur RR Biryani',          'Biryani, Chicken, Parotta',        4.4, '30-40 min', I.biryani, ['Biryani','Chicken','Non-Veg'],'Hosur','Town Center',        12.7409,77.8253,'10:00','22:30',100, 350),
  r('r46', 'Green Park Hotel Hosur',    'Veg, South Indian, Meals',         4.3, '25-35 min', I.veg,     ['Veg','Meals','Tiffin'],       'Hosur','Mathigiri',          12.7500,77.8100,'07:00','22:00', 80, 280),

  // ── DINDIGUL ──
  r('r47', 'Dindigul Thalappakatti',    'Biryani, Mutton, Chicken',         4.9, '30-45 min', I.biryani, ['Famous','Biryani','Mutton'],  'Dindigul','Club Road',       10.3673,77.9803,'11:00','23:00',150, 450),
  r('r48', 'Hotel Anandha Bhavan',      'Pure Veg, Tiffin, South Indian',   4.4, '20-30 min', I.idli,    ['Pure Veg','Tiffin','South Indian'],'Dindigul','Town',       10.3700,77.9820,'06:00','22:00', 60, 200),

  // ── THANJAVUR ──
  r('r49', 'Sathyam Mess Thanjavur',    'Traditional Meals, Kuzhambu',      4.5, '25-35 min', I.meals,   ['Traditional','Meals','Veg'],  'Thanjavur','Gandhiji Road',  10.7870,79.1378,'07:00','21:30', 70, 250),
  r('r50', 'Hotel Parisutham',          'Multi-Cuisine, Buffet, Biryani',   4.3, '35-50 min', I.hotel,   ['Buffet','Multi-Cuisine'],     'Thanjavur','Grand Anicut Canal Rd',10.7800,79.1200,'08:00','22:30',150, 500),

  // ── KOMARAPALAYAM (small town) ──
  r('r51', 'Sri Murugan Mess KPM',      'Parotta, Egg, Kuzhambu',           4.4, '15-25 min', I.parotta, ['Parotta','Egg','Local'],      'Komarapalayam','Bus Stand Rd',  11.4467,77.6960,'06:00','23:00', 50, 180),
  r('r52', 'Hotel Vasanth KPM',         'Meals, Tiffin, South Indian',      4.3, '20-30 min', I.idli,    ['Meals','Tiffin','Pure Veg'],  'Komarapalayam','Market Rd',     11.4460,77.6955,'06:00','21:30', 50, 180),
  r('r53', 'KPM Chicken Biryani',       'Biryani, Chicken, Non-Veg',        4.5, '20-30 min', I.biryani, ['Biryani','Chicken','Local'],  'Komarapalayam','Opp Bus Stand', 11.4470,77.6965,'10:00','22:00', 80, 250),

  // ── PALLIPALAYAM ──
  r('r54', 'Pallipalayam Naidu Mess',   'Kuzhambu, Rice, Non-Veg',          4.5, '15-25 min', I.meals,   ['Naidu Style','Non-Veg','Local'],'Pallipalayam','Town Center',  11.4819,77.7383,'07:00','22:00', 60, 220),
  r('r55', 'Sri Vinayaga Tiffin',       'Idli, Dosa, Pongal, Tiffin',       4.3, '15-20 min', I.idli,    ['Tiffin','Idli','Pure Veg'],   'Pallipalayam','Main Road',      11.4820,77.7380,'05:30','11:00', 30, 120),
  r('r56', 'Pallipalayam Mess Corner',  'Parotta, Kothu, Egg Curry',        4.4, '15-25 min', I.parotta, ['Parotta','Kothu','Egg'],      'Pallipalayam','Market Street',  11.4815,77.7390,'07:00','23:00', 50, 200),

  // ── BHAVANI ──
  r('r57', 'Hotel Kaveri Bhavani',      'South Indian, Meals, Biryani',     4.4, '20-30 min', I.meals,   ['Meals','Biryani','Local'],    'Bhavani','Kaveri Nagar',        11.4473,77.6838,'07:00','22:00', 70, 250),
  r('r58', 'Bhavani Parotta Corner',    'Parotta, Egg, Chicken Curry',      4.3, '15-25 min', I.parotta, ['Parotta','Egg','Night Food'], 'Bhavani','Bus Stand',           11.4468,77.6840,'07:00','23:30', 50, 180),
  r('r59', 'Sri Lakshmi Vilas Bhavani', 'Pure Veg, Tiffin, Sweets',         4.5, '15-25 min', I.veg,     ['Pure Veg','Tiffin','Sweets'], 'Bhavani','Car Street',          11.4480,77.6830,'06:00','21:00', 40, 160),

  // ── GOBICHETTIPALAYAM ──
  r('r60', 'Hotel Gobi Palace',         'South Indian, Biryani, Non-Veg',   4.4, '20-30 min', I.hotel,   ['Meals','Biryani','Non-Veg'],  'Gobichettipalayam','Main Rd',   11.4539,77.4337,'07:00','22:00', 80, 280),
  r('r61', 'Gobi Mess & Parotta',       'Parotta, Kuzhambu, Egg',           4.3, '15-25 min', I.parotta, ['Parotta','Kuzhambu','Local'], 'Gobichettipalayam','Bus Stand', 11.4535,77.4340,'06:30','23:00', 50, 180),

  // ── TIRUCHENGODE ──
  r('r62', 'Thirumurugan Hotel TCO',    'Meals, Kuzhambu, Non-Veg',         4.5, '20-30 min', I.curry,   ['Meals','Kuzhambu','Non-Veg'], 'Tiruchengode','Omalur Road',    11.3876,77.8953,'07:00','22:00', 70, 250),
  r('r63', 'TCO Parotta & Egg Shop',    'Parotta, Egg, Kothu',              4.2, '15-20 min', I.parotta, ['Parotta','Egg','Late Night'], 'Tiruchengode','Bus Stand',      11.3880,77.8960,'07:00','24:00', 40, 160),
  r('r64', 'Sri Vijaya Bhavan TCO',     'Pure Veg, Tiffin, South Indian',   4.4, '15-25 min', I.idli,    ['Tiffin','Pure Veg','Idli'],   'Tiruchengode','Sankagiri Rd',   11.3870,77.8945,'06:00','21:30', 40, 150),

  // ── RASIPURAM ──
  r('r65', 'Hotel Rasi Kumaran',        'South Indian, Meals, Tiffin',      4.3, '20-30 min', I.meals,   ['Meals','Tiffin','Local'],     'Rasipuram','Bus Stand Rd',      11.4611,78.1780,'06:00','22:00', 60, 220),
  r('r66', 'Rasi Parotta Kadai',        'Parotta, Kothu, Egg Biryani',      4.4, '15-25 min', I.parotta, ['Parotta','Kothu','Biryani'],  'Rasipuram','Market',            11.4615,78.1785,'07:00','23:00', 50, 200),

  // ── KANGAYAM ──
  r('r67', 'Hotel Kangayam Mess',       'Kuzhambu, Meals, Non-Veg',         4.3, '20-30 min', I.meals,   ['Meals','Kuzhambu','Non-Veg'], 'Kangayam','Main Road',          11.0040,77.5600,'07:00','22:00', 60, 220),
  r('r68', 'Kangayam Parotta Shop',     'Parotta, Egg, Veechu Parotta',     4.2, '15-20 min', I.parotta, ['Parotta','Egg','Veechu'],     'Kangayam','Bus Stand',          11.0045,77.5605,'07:00','23:30', 40, 160),

  // ── PERUNDURAI ──
  r('r69', 'Perundurai Mess',           'Meals, South Indian, Kuzhambu',    4.4, '20-30 min', I.meals,   ['Meals','Kuzhambu','Local'],   'Perundurai','SIDCO Road',       11.2764,77.5922,'07:00','22:00', 60, 220),
  r('r70', 'Hotel Vel Murugan PRD',     'Tiffin, Parotta, Biryani',         4.3, '20-30 min', I.biryani, ['Biryani','Tiffin','Local'],   'Perundurai','Bus Stop',         11.2760,77.5920,'06:00','22:30', 60, 220),

  // ── ANNUR ──
  r('r71', 'Annur Mess & Tiffin',       'Parotta, Kuzhambu, Tiffin',        4.4, '15-25 min', I.parotta, ['Parotta','Tiffin','Local'],   'Annur','Mettupalayam Road',     11.2400,77.1050,'06:00','22:30', 50, 180),
  r('r72', 'Annur Chicken Biryani',     'Biryani, Chicken, Non-Veg',        4.5, '20-30 min', I.biryani, ['Biryani','Chicken','Local'],  'Annur','Bus Stand',             11.2405,77.1055,'10:00','22:00', 80, 260),

  // ── AVINASHI ──
  r('r73', 'Avinashi Sree Mess',        'Meals, Non-Veg, South Indian',     4.4, '15-25 min', I.meals,   ['Meals','Non-Veg','Local'],    'Avinashi','Avinashi Town',      11.1947,77.2739,'07:00','22:00', 60, 220),
  r('r74', 'Kongu Meals Avinashi',      'Kongu Kuzhambu, Rice, Parotta',    4.5, '15-25 min', I.curry,   ['Kongu','Kuzhambu','Local'],   'Avinashi','NH Road',            11.1950,77.2745,'07:00','22:30', 60, 230),

  // ── SATHYAMANGALAM ──
  r('r75', 'Sathya Mess',               'Non-Veg, Meals, Forest Style',     4.5, '20-30 min', I.meals,   ['Non-Veg','Meals','Local'],    'Sathyamangalam','Bus Stand',    11.5067,77.2384,'07:00','22:00', 70, 250),
  r('r76', 'Hotel Murugan STM',         'South Indian, Tiffin, Parotta',    4.3, '15-25 min', I.parotta, ['Tiffin','Parotta','Local'],   'Sathyamangalam','Main Road',    11.5065,77.2380,'06:00','22:30', 50, 180),

  // ── KARUR ──
  r('r77', 'Hotel Mayuri Karur',        'Biryani, Non-Veg, South Indian',   4.5, '25-35 min', I.biryani, ['Biryani','Non-Veg','Meals'],  'Karur','Gandhipuram',           10.9601,78.0766,'07:00','22:30',100, 320),
  r('r78', 'Karur Annapoorna',          'Pure Veg, Tiffin, Sweets',         4.6, '20-30 min', I.veg,     ['Pure Veg','Tiffin','Sweets'], 'Karur','Town',                  10.9610,78.0770,'06:00','21:30', 50, 180),
  r('r79', 'Hotel Vijay Karur',         'South Indian, Meals, Parotta',     4.3, '20-30 min', I.meals,   ['Meals','Parotta','Local'],    'Karur','Thanthonimalai',        10.9590,78.0750,'07:00','22:00', 70, 250),

  // ── POLLACHI ──
  r('r80', 'Hotel Murugan Pollachi',    'South Indian, Meals, Tiffin',      4.5, '20-30 min', I.idli,    ['Meals','Tiffin','Pure Veg'],  'Pollachi','Oppanakara St',      10.6563,77.0085,'06:00','22:00', 60, 200),
  r('r81', 'Pollachi Biryani House',    'Biryani, Chicken, Mutton',         4.4, '25-35 min', I.biryani, ['Biryani','Chicken','Mutton'], 'Pollachi','New Bus Stand',      10.6555,77.0090,'10:00','22:30',100, 350),
  r('r82', 'Eco Hills Cafe Pollachi',   'Snacks, Juice, Tiffin, Veg',       4.3, '15-25 min', I.cafe,    ['Cafe','Snacks','Veg'],        'Pollachi','Valparai Road',      10.6570,77.0075,'08:00','21:00', 60, 200),

  // ── KUMBAKONAM ──
  r('r83', 'Hotel Raya Kumbakonam',     'South Indian, Meals, Tiffin',      4.6, '20-30 min', I.idli,    ['Meals','Tiffin','Pure Veg'],  'Kumbakonam','TSR Big Street',   10.9617,79.3788,'06:00','22:00', 60, 200),
  r('r84', 'Kumbakonam Degree Coffee',  'Filter Coffee, Tiffin, Snacks',    4.8, '15-20 min', I.cafe,    ['Coffee','Tiffin','Famous'],   'Kumbakonam','Sarangapani St',   10.9620,79.3795,'05:30','21:00', 30, 120),
  r('r85', 'Karpagam Mess KBM',         'Meals, Kuzhambu, Non-Veg',         4.4, '20-30 min', I.curry,   ['Meals','Kuzhambu','Non-Veg'], 'Kumbakonam','Nagaswaram Rd',    10.9610,79.3780,'07:00','22:00', 70, 250),

  // ── NAGERCOIL ──
  r('r86', 'Hotel Ashoka Nagercoil',    'South Indian, Biryani, Meals',     4.5, '25-35 min', I.hotel,   ['Meals','Biryani','Multi'],    'Nagercoil','KP Road',           8.1780,77.4347,'07:00','22:30',100, 320),
  r('r87', 'Nagercoil Parotta Kadai',   'Parotta, Egg, Kuzhambu',           4.3, '15-25 min', I.parotta, ['Parotta','Egg','Local'],      'Nagercoil','Bus Stand',         8.1785,77.4350,'07:00','23:30', 50, 180),

  // ── SIVAKASI ──
  r('r88', 'Hotel Manimaran Sivakasi',  'Meals, Non-Veg, South Indian',     4.4, '20-30 min', I.meals,   ['Meals','Non-Veg','Local'],    'Sivakasi','Rajaji Street',      9.4528,77.7991,'07:00','22:00', 70, 250),
  r('r89', 'Sivakasi Biryani Point',    'Biryani, Chicken, Non-Veg',        4.3, '25-35 min', I.biryani, ['Biryani','Chicken','Local'],  'Sivakasi','Alagappa Nagar',     9.4530,77.7995,'10:00','22:30',100, 320),

  // ── SANKAGIRI ──
  r('r90', 'Sankagiri Mess',            'Non-Veg Meals, Parotta, Egg',      4.3, '15-25 min', I.parotta, ['Parotta','Egg','Non-Veg'],   'Sankagiri','Main Rd',           11.7623,77.9025,'06:30','23:00', 50, 180),

  // ── METTUPALAYAM ──
  r('r91', 'Hotel Nilgiri Mett',        'South Indian, Tiffin, Meals',      4.4, '20-30 min', I.idli,    ['Tiffin','Meals','Local'],     'Mettupalayam','Ooty Road',      11.2983,76.9385,'06:00','22:00', 60, 200),
  r('r92', 'Mett Parotta Shop',         'Parotta, Egg, Kothu, Kuzhambu',    4.3, '15-20 min', I.parotta, ['Parotta','Kothu','Egg'],      'Mettupalayam','Bus Stand',      11.2980,76.9380,'07:00','23:30', 40, 160),

  // ── DHARAPURAM ──
  r('r93', 'Hotel Selvam Dharapuram',   'Meals, Tiffin, South Indian',      4.3, '20-30 min', I.meals,   ['Meals','Tiffin','Local'],     'Dharapuram','Udumalpet Road',   10.7337,77.5060,'06:00','22:00', 60, 210),
  r('r94', 'Dharapuram Parotta Corner', 'Parotta, Egg, Kuzhambu',           4.2, '15-25 min', I.parotta, ['Parotta','Egg','Night'],      'Dharapuram','Bus Stand',        10.7340,77.5065,'07:00','23:30', 40, 160),
];

