
export { RESTAURANTS } from './restaurantsData';



export const CATEGORIES = [
    'All', 'Breakfast', 'Meals & Biryani', 'Egg', 'Parotta & Breads', 'Idli & Dosa', 
    'Appam & Sandhavai', 'Indian Curries', 'Rice & Noodles', 'Fry', 'Starters', 'Beverages', 'Desserts', 'Veg'
];

export const SOUTH_INDIAN_MENU = [
    // EXISTING BREAKFAST
    { _id: 'b1', category: 'Breakfast', name: 'Masala Dosa', description: 'Crispy golden crepe filled with spiced potato masala, served with coconut chutney & sambar.', price: 80, spice: 2, veg: true, popular: true, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'b2', category: 'Breakfast', name: 'Ghee Roast Dosa', description: 'Paper-thin dosa lavished with pure ghee, crispy & golden — a classic Udupi speciality.', price: 95, spice: 1, veg: true, popular: true, image: '/food-images/Ghee roast dosa.jpeg', restaurantId: 'r2' },
    { _id: 'b3', category: 'Breakfast', name: 'Idli Sambar', description: 'Soft steamed rice cakes served with aromatic lentil sambar and three chutneys.', price: 70, spice: 1, veg: true, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r2' },
    { _id: 'b4', category: 'Breakfast', name: 'Medu Vada', description: 'Crispy urad dal fritters with a fluffy centre, paired with coconut chutney and sambar.', price: 65, spice: 1, veg: true, popular: false, image: '/food-images/Methu vada.webp', restaurantId: 'r2' },
    { _id: 'b5', category: 'Breakfast', name: 'Ven Pongal', description: 'Creamy rice & moong dal porridge tempered with black pepper, cumin, ginger & cashews.', price: 75, spice: 1, veg: true, popular: false, image: '/food-images/ven-pongal.jpg', restaurantId: 'r2' },
    { _id: 'b6', category: 'Breakfast', name: 'Rava Dosa', description: 'Lacy, crispy semolina crepe with onion & coriander, served with spicy tomato chutney.', price: 90, spice: 2, veg: true, popular: true, image: '/food-images/Rava dosa.jpeg', restaurantId: 'r2' },
    
    // EXISTING BEVERAGES & DESSERTS & OTHERS
    { _id: 'bev1', category: 'Beverages', name: 'Filter Coffee', description: 'Authentic South Indian filter coffee — frothy decoction blended with hot milk & sugar.', price: 45, spice: 0, veg: true, popular: true, image: '/food-images/Filter Coffee.jpeg', restaurantId: 'r2' },
    { _id: 'bev2', category: 'Beverages', name: 'Masala Chai', description: 'Spiced tea brewed with cardamom, ginger, cloves & cinnamon — a warming classic.', price: 40, spice: 1, veg: true, popular: false, image: '/food-images/Masala Chai.jpeg', restaurantId: 'r2' },
    { _id: 'd1', category: 'Desserts', name: 'Tirunelveli Halwa', description: 'The legendary wheat halwa from Tirunelveli — deep amber, ghee-laden & melt-in-mouth.', price: 100, spice: 0, veg: true, popular: true, image: '/food-images/Tirunelveli Halwa.jpeg', restaurantId: 'r2' },
    { _id: 'd2', category: 'Desserts', name: 'Payasam', description: 'Traditional vermicelli kheer with cardamom, saffron, cashews & raisins in thickened milk.', price: 90, spice: 0, veg: true, popular: true, image: '/food-images/Payasam.jpeg', restaurantId: 'r2' },
    { _id: 'st1', category: 'Starters', name: 'Chicken 65', description: 'Deep-fried spicy chicken morsels marinated in fiery red chillies and curry leaves.', price: 180, spice: 3, veg: false, popular: true, image: '/food-images/Chicken 65.png', restaurantId: 'r1' },
    { _id: 'fr1', category: 'Fry', name: 'Nethili Fish Fry', description: 'Crispy, spicy deep-fried anchovies tossed with regional spices and lemon juice.', price: 200, spice: 3, veg: false, popular: true, image: '/food-images/Nethili Fish Fry.jpeg', restaurantId: 'r1' },

    // Meals & Biryani
    { _id: 'mb1', category: 'Meals & Biryani', name: 'Erode Spl Veg Meals', description: 'Authentic Erode style vegetarian meals.', price: 120, spice: 1, veg: true, popular: true, image: '/food-images/Erode Spl Veg Meals.jpeg', restaurantId: 'r1' },
    { _id: 'mb2', category: 'Meals & Biryani', name: 'Cup Meals', description: 'Quick and tasty vegetarian cup meals.', price: 80, spice: 1, veg: true, popular: false, image: '/food-images/Cup Meals.jpeg', restaurantId: 'r1' },
    { _id: 'mb3', category: 'Meals & Biryani', name: 'Annur Kozhi Kuzhambu (Lunch)', description: 'Lunch special chicken curry.', price: 180, spice: 3, veg: false, popular: true, image: '/food-images/Kholi kuzhambu.webp', restaurantId: 'r1' },
    { _id: 'mb4', category: 'Meals & Biryani', name: 'Annur Mutton Kuzhambu (Lunch)', description: 'Lunch special mutton curry.', price: 250, spice: 3, veg: false, popular: true, image: '/food-images/Mutton-Kulambu.jpg', restaurantId: 'r1' },
    { _id: 'mb5', category: 'Meals & Biryani', name: 'Mansatti Meen Kuzhambu (Lunch)', description: 'Traditional clay pot fish curry.', price: 220, spice: 3, veg: false, popular: true, image: '/food-images/Meen kuzhambu.jpeg', restaurantId: 'r1' },
    { _id: 'mb6', category: 'Meals & Biryani', name: 'Maatukozhi Kuzhambu (Lunch)', description: 'Special country meat curry.', price: 200, spice: 3, veg: false, popular: true, image: '/food-images/Kholi kuzhambu.webp', restaurantId: 'r1' },
    { _id: 'mb7', category: 'Meals & Biryani', name: 'Annur Yerai Kuzhambu (Lunch)', description: 'Special regional prawn curry.', price: 240, spice: 2, veg: false, popular: false, image: '/food-images/Eral kuzhambu.jpeg', restaurantId: 'r1' },
    { _id: 'mb8', category: 'Meals & Biryani', name: 'Mutton Biryani', description: 'Aromatic basmati rice cooked with tender mutton.', price: 280, spice: 2, veg: false, popular: true, image: '/food-images/Mutton-Biryani.jpg', restaurantId: 'r1' },
    { _id: 'mb9', category: 'Meals & Biryani', name: 'Chicken Biryani', description: 'Fragrant rice and chicken biryani.', price: 220, spice: 2, veg: false, popular: true, image: '/food-images/Chicken briyani.avif', restaurantId: 'r1' },
    { _id: 'mb10', category: 'Meals & Biryani', name: '100 Biryani', description: 'Special localized biryani preparation.', price: 100, spice: 2, veg: false, popular: false, image: '/food-images/Chicken briyani.avif', restaurantId: 'r1' },
    { _id: 'mb11', category: 'Meals & Biryani', name: 'Mixed Vegetable Biryani', description: 'Flavorful vegetable biryani.', price: 160, spice: 1, veg: true, popular: false, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r1' },
    { _id: 'mb12', category: 'Meals & Biryani', name: 'Spl Curd Rice', description: 'Special curd rice.', price: 90, spice: 0, veg: true, popular: false, image: '/food-images/curd rice.jpeg', restaurantId: 'r1' },
    { _id: 'mb13', category: 'Meals & Biryani', name: 'Extra Curd / Gulcand', description: 'Extra portion of curd or sweet gulcand.', price: 30, spice: 0, veg: true, popular: false, image: '/food-images/Extra Curd.webp', restaurantId: 'r1' },

    // Egg
    { _id: 'e1', category: 'Egg', name: 'Kalaki (Plain / Kuzhambu)', description: 'Soft creamy egg delicacy.', price: 30, spice: 2, veg: false, popular: true, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e2', category: 'Egg', name: 'Onion Kalaki', description: 'Kalaki with finely chopped onions.', price: 40, spice: 2, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e3', category: 'Egg', name: 'Half / Full Boil', description: 'Perfectly boiled eggs.', price: 20, spice: 0, veg: false, popular: true, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e4', category: 'Egg', name: 'Thengai Ennai Omelette', description: 'Omelette cooked in coconut oil.', price: 40, spice: 1, veg: false, popular: true, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e5', category: 'Egg', name: 'Kuzhi Karandi Omelette', description: 'Fluffy traditional pan omelette.', price: 35, spice: 1, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e6', category: 'Egg', name: 'Chinna Vengayam Omelette', description: 'Small onion omelette.', price: 50, spice: 1, veg: false, popular: true, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e7', category: 'Egg', name: 'Chicken Omelette (2 Eggs)', description: 'Stuffed chicken omelette.', price: 80, spice: 2, veg: false, popular: true, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e8', category: 'Egg', name: 'Muttai Porial', description: 'Scrambled eggs with spices.', price: 50, spice: 1, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e9', category: 'Egg', name: 'Chinna Vengayam Muttai Porial', description: 'Small onion scrambled eggs.', price: 60, spice: 1, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e10', category: 'Egg', name: 'Muttai Mass', description: 'Rich and spicy egg mass.', price: 60, spice: 3, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e11', category: 'Egg', name: 'Muttai Sambal', description: 'Spicy egg preparation.', price: 70, spice: 3, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e12', category: 'Egg', name: 'Chilli Egg (Chinese / Andhra)', description: 'Spicy chilli egg.', price: 80, spice: 3, veg: false, popular: true, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },
    { _id: 'e13', category: 'Egg', name: 'Mutta Thakkali Kuzhambu', description: 'Tomato based egg curry.', price: 90, spice: 2, veg: false, popular: false, image: '/food-images/Kalaki.webp', restaurantId: 'r3' },

    // Parotta & Breads
    { _id: 'pb1', category: 'Parotta & Breads', name: 'Parotta (1 Pc)', description: 'Flaky layered bread.', price: 25, spice: 0, veg: true, popular: true, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb2', category: 'Parotta & Breads', name: 'Chapathi (1 Pc)', description: 'Soft wheat flatbread.', price: 20, spice: 0, veg: true, popular: false, image: '/food-images/Naan roti.jpeg', restaurantId: 'r3' },
    { _id: 'pb3', category: 'Parotta & Breads', name: 'Ghee Parotta', description: 'Parotta cooked with pure ghee.', price: 40, spice: 0, veg: true, popular: true, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb4', category: 'Parotta & Breads', name: 'Veechu (Plain / Egg)', description: 'Thinly stretched parotta.', price: 30, spice: 0, veg: false, popular: false, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb5', category: 'Parotta & Breads', name: 'Palova Veechu', description: 'Special layered parotta.', price: 40, spice: 0, veg: false, popular: false, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb6', category: 'Parotta & Breads', name: 'Erodu Rotti', description: 'Special Erode style rotti.', price: 35, spice: 0, veg: true, popular: false, image: '/food-images/Naan roti.jpeg', restaurantId: 'r3' },
    { _id: 'pb7', category: 'Parotta & Breads', name: 'Erodu Spl Muttai Rotti', description: 'Special Erode style egg rotti.', price: 50, spice: 1, veg: false, popular: true, image: '/food-images/Naan roti.jpeg', restaurantId: 'r3' },
    { _id: 'pb8', category: 'Parotta & Breads', name: 'Thool Parotta', description: 'Shredded crispy parotta.', price: 60, spice: 0, veg: true, popular: false, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb9', category: 'Parotta & Breads', name: 'Kothu (Egg / Veg)', description: 'Shredded parotta stir fried.', price: 120, spice: 2, veg: false, popular: true, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb10', category: 'Parotta & Breads', name: 'Kothu (Chicken / Mutton)', description: 'Shredded parotta stir fried with meat.', price: 160, spice: 2, veg: false, popular: true, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb11', category: 'Parotta & Breads', name: 'Laapa (Egg / Paneer)', description: 'Stuffed parotta.', price: 120, spice: 2, veg: false, popular: true, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },
    { _id: 'pb12', category: 'Parotta & Breads', name: 'Laapa (Chicken / Mutton)', description: 'Meat stuffed parotta.', price: 160, spice: 2, veg: false, popular: true, image: '/food-images/Parotta.jpeg', restaurantId: 'r3' },

    // Idli & Dosa
    { _id: 'id1', category: 'Idli & Dosa', name: 'Idli (1 Pc)', description: 'Soft steamed rice cakes.', price: 15, spice: 0, veg: true, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r2' },
    { _id: 'id2', category: 'Idli & Dosa', name: 'Kal Kothu Idli (Egg / Chicken)', description: 'Minced idli with egg or chicken.', price: 100, spice: 2, veg: false, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r2' },
    { _id: 'id3', category: 'Idli & Dosa', name: 'Mutton Kal Kothu Idli', description: 'Minced idli with mutton.', price: 140, spice: 2, veg: false, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r2' },
    { _id: 'id4', category: 'Idli & Dosa', name: 'Podi Idli (Paniyaram)', description: 'Spiced idli bites.', price: 60, spice: 1, veg: true, popular: false, image: '/food-images/meals.jpg', restaurantId: 'r2' },
    { _id: 'id5', category: 'Idli & Dosa', name: 'Paniyaram Spls (Plain / Egg)', description: 'Plain or Egg paniyaram.', price: 60, spice: 1, veg: false, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r2' },
    { _id: 'id6', category: 'Idli & Dosa', name: 'Veechu Dosai (Plain / Egg)', description: 'Thin veechu dosa.', price: 70, spice: 0, veg: false, popular: false, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id7', category: 'Idli & Dosa', name: 'Kari Dosai (Chicken / Mutton)', description: 'Dosa topped with minced meat.', price: 150, spice: 2, veg: false, popular: true, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id8', category: 'Idli & Dosa', name: 'Chinnu Vengayam Uttapam', description: 'Small onion thick dosa.', price: 80, spice: 1, veg: true, popular: false, image: '/food-images/Rava dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id9', category: 'Idli & Dosa', name: 'Roast (Plain / Podi)', description: 'Crispy plain or spiced dosa.', price: 60, spice: 1, veg: true, popular: true, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id10', category: 'Idli & Dosa', name: 'Roast (Onion / Egg)', description: 'Crispy onion or egg dosa.', price: 80, spice: 1, veg: false, popular: true, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id11', category: 'Idli & Dosa', name: 'Roast (Ghee / Amul Butter)', description: 'Rich butter or ghee dosa.', price: 90, spice: 0, veg: true, popular: true, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id12', category: 'Idli & Dosa', name: 'Chinthamani Roast', description: 'Special chinthamani spiced dosa.', price: 100, spice: 2, veg: true, popular: false, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id13', category: 'Idli & Dosa', name: 'Nei Sakkarai Roast', description: 'Sweet ghee and sugar dosa.', price: 70, spice: 0, veg: true, popular: false, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },
    { _id: 'id14', category: 'Idli & Dosa', name: 'Cheema Roast (Chicken / Mutton)', description: 'Dosa with minced meat roast.', price: 160, spice: 2, veg: false, popular: true, image: '/food-images/Masala dosa.jpeg', restaurantId: 'r2' },

    // Appam & Sandhavai
    { _id: 'as1', category: 'Appam & Sandhavai', name: 'Appam (Plain / Egg)', description: 'Lacy rice pancakes.', price: 50, spice: 0, veg: false, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r4' },
    { _id: 'as2', category: 'Appam & Sandhavai', name: 'Appam with Coconut Milk', description: 'Appam served with sweetened coconut milk.', price: 70, spice: 0, veg: true, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r4' },
    { _id: 'as3', category: 'Appam & Sandhavai', name: 'Sandhavai (Per Portion)', description: 'String hoppers.', price: 60, spice: 0, veg: true, popular: false, image: '/food-images/meals.jpg', restaurantId: 'r4' },
    { _id: 'as4', category: 'Appam & Sandhavai', name: 'Sandhavai with Coconut Milk', description: 'String hoppers with coconut milk.', price: 80, spice: 0, veg: true, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r4' },
    { _id: 'as5', category: 'Appam & Sandhavai', name: 'Egg / Paneer Kothu Sandhavai', description: 'Minced string hoppers with egg or paneer.', price: 120, spice: 2, veg: false, popular: false, image: '/food-images/meals.jpg', restaurantId: 'r4' },
    { _id: 'as6', category: 'Appam & Sandhavai', name: 'Chicken Kothu Sandhavai', description: 'Minced string hoppers with chicken.', price: 140, spice: 2, veg: false, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r4' },
    { _id: 'as7', category: 'Appam & Sandhavai', name: 'Mutton Kothu Sandhavai', description: 'Minced string hoppers with mutton.', price: 160, spice: 2, veg: false, popular: true, image: '/food-images/meals.jpg', restaurantId: 'r4' },

    // Indian Curries
    { _id: 'ic1', category: 'Indian Curries', name: 'Butter Chicken', description: 'Creamy tomato and butter chicken gravy.', price: 240, spice: 1, veg: false, popular: true, image: '/food-images/Kholi kuzhambu.webp', restaurantId: 'r4' },
    { _id: 'ic2', category: 'Indian Curries', name: 'Tikka Masala (Paneer / Chicken)', description: 'Spiced tikka chunks in rich gravy.', price: 220, spice: 2, veg: false, popular: true, image: '/food-images/Kholi kuzhambu.webp', restaurantId: 'r4' },
    { _id: 'ic3', category: 'Indian Curries', name: 'Paneer Butter Masala', description: 'Creamy tomato and paneer gravy.', price: 200, spice: 1, veg: true, popular: true, image: '/food-images/Panner butter masala.jpeg', restaurantId: 'r4' },
    { _id: 'ic4', category: 'Indian Curries', name: 'White Malai (Paneer / Chicken)', description: 'Rich white malai curry.', price: 230, spice: 0, veg: false, popular: false, image: '/food-images/Kholi kuzhambu.webp', restaurantId: 'r4' },
    { _id: 'ic5', category: 'Indian Curries', name: 'Chef Spl (Paneer / Chicken)', description: 'Chef special rich gravy.', price: 250, spice: 2, veg: false, popular: true, image: '/food-images/Mutton-Kulambu.jpg', restaurantId: 'r4' },
    { _id: 'ic6', category: 'Indian Curries', name: 'Kadai Veg Curry', description: 'Mixed vegetables in a spiced kadai gravy.', price: 180, spice: 2, veg: true, popular: false, image: '/food-images/Mutton-Kulambu.jpg', restaurantId: 'r4' },
    { _id: 'ic7', category: 'Indian Curries', name: 'Kadai (Vegetable / Paneer)', description: 'Spiced thick kadai gravy.', price: 190, spice: 2, veg: true, popular: false, image: '/food-images/Mutton-Kulambu.jpg', restaurantId: 'r4' },
    { _id: 'ic8', category: 'Indian Curries', name: 'Stew (Veg / Chicken)', description: 'Mild coconut milk stew.', price: 200, spice: 0, veg: false, popular: false, image: '/food-images/Mutton-Kulambu.jpg', restaurantId: 'r4' },
    { _id: 'ic9', category: 'Indian Curries', name: 'Gobi / Mushroom Masala', description: 'Rich cauliflower or mushroom curry.', price: 180, spice: 2, veg: true, popular: false, image: '/food-images/Mutton-Kulambu.jpg', restaurantId: 'r4' },

    // Rice & Noodles
    { _id: 'rn1', category: 'Rice & Noodles', name: 'Hallabath Rice (Egg / Chicken)', description: 'Special flavored rice.', price: 160, spice: 1, veg: false, popular: false, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r5' },
    { _id: 'rn2', category: 'Rice & Noodles', name: 'Fried Rice (Veg / Egg)', description: 'Classic wok-tossed fried rice.', price: 130, spice: 1, veg: false, popular: true, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r5' },
    { _id: 'rn3', category: 'Rice & Noodles', name: 'Fried Rice (Mushroom / Paneer)', description: 'Fried rice with mushroom or paneer.', price: 150, spice: 1, veg: true, popular: true, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r5' },
    { _id: 'rn4', category: 'Rice & Noodles', name: 'Fried Rice (Chicken / Prawn)', description: 'Meat based fried rice.', price: 170, spice: 1, veg: false, popular: true, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r5' },
    { _id: 'rn5', category: 'Rice & Noodles', name: 'Noodles (Veg / Egg)', description: 'Stir-fried noodles.', price: 130, spice: 1, veg: false, popular: true, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r5' },
    { _id: 'rn6', category: 'Rice & Noodles', name: 'Noodles (Paneer / Chicken)', description: 'Noodles with paneer or chicken.', price: 160, spice: 1, veg: false, popular: true, image: '/food-images/Mixed veg briyani.jpg', restaurantId: 'r5' },
    { _id: 'rn7', category: 'Rice & Noodles', name: 'Chutna (Extra)', description: 'Extra serving of chutney.', price: 20, spice: 1, veg: true, popular: false, image: '/food-images/meals.jpg', restaurantId: 'r5' },
];
