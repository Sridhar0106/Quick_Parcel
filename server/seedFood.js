const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Restaurant = require('./models/Restaurant');
const Food = require('./models/Food');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });

const SAMPLE_FOODS = [
    {
        name: 'Crispy Masala Dosa',
        description: 'Thin, crispy crepe made of fermented rice and lentil batter, filled with a spiced potato mash. Served with coconut chutney and sambar.',
        price: 80,
        image: '/food-images/Masala dosa.jpeg',
        available: true,
        category: 'Breakfast',
        veg: true,
        popular: true,
        spice: 1
    },
    {
        name: 'Ghee Roast Dosa',
        description: 'Golden paper-thin crispy roast cooked with generous pure ghee. Perfect with hot lentil sambar.',
        price: 95,
        image: '/food-images/Ghee roast dosa.jpeg',
        available: true,
        category: 'Breakfast',
        veg: true,
        popular: true,
        spice: 0
    },
    {
        name: 'Traditional South Indian Meals',
        description: 'Authentic elaborate meal spread with white rice, sambar, rasam, kootu, poriyal, appalam, pickle, and fresh curd.',
        price: 140,
        image: '/food-images/meals.jpg',
        available: true,
        category: 'Meals & Biryani',
        veg: true,
        popular: true,
        spice: 1
    },
    {
        name: 'Crispy Medu Vada (2 Pcs)',
        description: 'Deep-fried savory doughnut-shaped fritters made from black lentil batter, green chillies, and ginger.',
        price: 60,
        image: '/food-images/Methu vada.webp',
        available: true,
        category: 'Breakfast',
        veg: true,
        popular: false,
        spice: 1
    },
    {
        name: 'Ghee Ven Pongal',
        description: 'Classic hot rice and yellow moong dal porridge seasoned with roasted black pepper, cumin, ginger, and cashews in ghee.',
        price: 75,
        image: '/food-images/ven-pongal.jpg',
        available: true,
        category: 'Breakfast',
        veg: true,
        popular: false,
        spice: 1
    },
    {
        name: 'Onion Rava Dosa',
        description: 'Crispy lacy crepe made with semolina, rice flour, tempered black pepper, cumin, ginger, and finely chopped red onions.',
        price: 90,
        image: '/food-images/Rava dosa.jpeg',
        available: true,
        category: 'Breakfast',
        veg: true,
        popular: true,
        spice: 1
    },
    {
        name: 'Authentic Filter Coffee',
        description: 'Traditional hot and frothy South Indian filter coffee brewed to perfection with premium chicory-coffee blend.',
        price: 45,
        image: '/food-images/Filter Coffee.jpeg',
        available: true,
        category: 'Beverages',
        veg: true,
        popular: true,
        spice: 0
    },
    {
        name: 'Cardamom Masala Chai',
        description: 'Aromatic milk tea infused with freshly ground green cardamom, ginger, and spices.',
        price: 40,
        image: '/food-images/Masala Chai.jpeg',
        available: true,
        category: 'Beverages',
        veg: true,
        popular: false,
        spice: 1
    },
    {
        name: 'Tirunelveli Wheat Halwa',
        description: 'The legendary wheat halwa from Tirunelveli — deep amber color, rich with pure ghee and cashew nuts, melts in your mouth.',
        price: 100,
        image: '/food-images/Tirunelveli Halwa.jpeg',
        available: true,
        category: 'Desserts',
        veg: true,
        popular: true,
        spice: 0
    },
    {
        name: 'Elaneer Payasam',
        description: 'Chilled dessert made with tender coconut pulp, coconut milk, condensed milk, and cardamoms.',
        price: 90,
        image: '/food-images/Payasam.jpeg',
        available: true,
        category: 'Desserts',
        veg: true,
        popular: true,
        spice: 0
    },
    {
        name: 'Spicy Chicken 65',
        description: 'Crispy deep-fried chicken cubes marinated in ginger-garlic, curry leaves, red chillies, and yoghurt.',
        price: 180,
        image: '/food-images/Chicken 65.png',
        available: true,
        category: 'Starters',
        veg: false,
        popular: true,
        spice: 3
    },
    {
        name: 'Nethili Fish Fry',
        description: 'Crispy, spicy deep-fried anchovies tossed with regional podi spices and lemon juice.',
        price: 200,
        image: '/food-images/Nethili Fish Fry.jpeg',
        available: true,
        category: 'Fry',
        veg: false,
        popular: true,
        spice: 3
    },
    {
        name: 'Erode Spl Veg Meals',
        description: 'Authentic Erode Kongunadu style vegetarian meals, served with local special rice, gravies, and curries.',
        price: 130,
        image: '/food-images/Erode Spl Veg Meals.jpeg',
        available: true,
        category: 'Meals & Biryani',
        veg: true,
        popular: true,
        spice: 1
    },
    {
        name: 'Mini Cup Meals',
        description: 'A compact and tasty rice combo meal served with sambar rice, curd rice, and a dry vegetable side dish.',
        price: 90,
        image: '/food-images/Cup Meals.jpeg',
        available: true,
        category: 'Meals & Biryani',
        veg: true,
        popular: false,
        spice: 1
    },
    {
        name: 'Annur Kozhi Kuzhambu',
        description: 'Authentic village-style chicken curry cooked in an aromatic, freshly ground hot pepper gravy.',
        price: 190,
        image: '/food-images/Kholi kuzhambu.webp',
        available: true,
        category: 'Indian Curries',
        veg: false,
        popular: true,
        spice: 3
    },
    {
        name: 'Annur Mutton Kuzhambu',
        description: 'Tender mutton cooked in a heavy claypot with shallots, garlic, and home-style crushed spices.',
        price: 260,
        image: '/food-images/Mutton-Kulambu.jpg',
        available: true,
        category: 'Indian Curries',
        veg: false,
        popular: true,
        spice: 3
    },
    {
        name: 'Claypot Meen Kuzhambu',
        description: 'Traditional tanginess of village fish curry cooked with fresh raw mangoes, shallots, and local sea fish in a claypot.',
        price: 230,
        image: '/food-images/Meen kuzhambu.jpeg',
        available: true,
        category: 'Indian Curries',
        veg: false,
        popular: true,
        spice: 3
    },
    {
        name: 'Annur Eral Kuzhambu',
        description: 'Fresh prawns slow-cooked in a spicy and tangy tamarind-based onion gravy with curry leaves.',
        price: 250,
        image: '/food-images/Eral kuzhambu.jpeg',
        available: true,
        category: 'Indian Curries',
        veg: false,
        popular: false,
        spice: 2
    },
    {
        name: 'Seeraga Samba Mutton Biryani',
        description: 'Traditional Dindigul style mutton biryani prepared with premium short-grain Seeraga Samba rice and tender mutton pieces.',
        price: 285,
        image: '/food-images/Mutton-Biryani.jpg',
        available: true,
        category: 'Meals & Biryani',
        veg: false,
        popular: true,
        spice: 2
    },
    {
        name: 'Seeraga Samba Chicken Biryani',
        description: 'Fragrant Seeraga Samba rice slow-cooked with country chicken, fresh mint, coriander, and native spices in ghee.',
        price: 225,
        image: '/food-images/Chicken briyani.avif',
        available: true,
        category: 'Meals & Biryani',
        veg: false,
        popular: true,
        spice: 2
    },
    {
        name: 'Mixed Vegetable Biryani',
        description: 'Aromatic basmati rice cooked with fresh beans, carrots, peas, and double-beans in a rich spice blend.',
        price: 165,
        image: '/food-images/Mixed veg briyani.jpg',
        available: true,
        category: 'Meals & Biryani',
        veg: true,
        popular: false,
        spice: 1
    },
    {
        name: 'Special Curd Rice',
        description: 'Creamy, soft curd rice tempered with mustard seeds, ginger, curry leaves, green chillies, and fresh pomegranate seeds.',
        price: 90,
        image: '/food-images/curd rice.jpeg',
        available: true,
        category: 'Meals & Biryani',
        veg: true,
        popular: false,
        spice: 0
    },
    {
        name: 'Premium Extra Curd',
        description: 'Thick, creamy clay-set local cow milk curd, perfect cooling side for spicy biryanis.',
        price: 30,
        image: '/food-images/Extra Curd.webp',
        available: true,
        category: 'Beverages',
        veg: true,
        popular: false,
        spice: 0
    },
    {
        name: 'Plain Egg Kalaki',
        description: 'The famous Madurai road-side special — soft, juicy scrambled eggs folded with rich chicken/mutton gravy.',
        price: 35,
        image: '/food-images/Kalaki.webp',
        available: true,
        category: 'Egg',
        veg: false,
        popular: true,
        spice: 2
    },
    {
        name: 'Layered Malabar Parotta (2 Pcs)',
        description: 'Classic flaky, multi-layered soft flatbread made of refined wheat flour. Perfect companion for spicy curries.',
        price: 50,
        image: '/food-images/Parotta.jpeg',
        available: true,
        category: 'Parotta & Breads',
        veg: true,
        popular: true,
        spice: 0
    },
    {
        name: 'Butter Naan & Roti Basket',
        description: 'Tandoor-baked soft leavened butter naan and whole wheat roti, brushed with unsalted premium butter.',
        price: 60,
        image: '/food-images/Naan roti.jpeg',
        available: true,
        category: 'Parotta & Breads',
        veg: true,
        popular: false,
        spice: 0
    },
    {
        name: 'Paneer Butter Masala',
        description: 'Fresh paneer cubes cooked in a rich, creamy, and mildly sweet onion-tomato gravy with butter and fresh cream.',
        price: 200,
        image: '/food-images/Panner butter masala.jpeg',
        available: true,
        category: 'Indian Curries',
        veg: true,
        popular: true,
        spice: 1
    }
];

const seedFood = async () => {
    try {
        console.log('Connecting to database...');
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quickparcel');
        console.log('Database connected successfully.');

        console.log('Clearing existing food items from collection...');
        await Food.deleteMany({});
        console.log('Collection cleared.');

        const restaurants = await Restaurant.find({});
        console.log(`Found ${restaurants.length} restaurants in the database.`);

        let totalInserted = 0;
        for (const res of restaurants) {
            const resId = res._id.toString();
            console.log(`Seeding food items for restaurant: "${res.name}" (${resId})...`);
            const itemsToInsert = SAMPLE_FOODS.map(food => ({
                ...food,
                restaurantId: resId
            }));
            await Food.insertMany(itemsToInsert);
            totalInserted += itemsToInsert.length;
        }

        console.log(`Seeding completed. Inserted ${totalInserted} food items.`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding food items:', error);
        process.exit(1);
    }
};

seedFood();

