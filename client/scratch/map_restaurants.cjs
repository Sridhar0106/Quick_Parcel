const fs = require('fs');

let content = fs.readFileSync('src/data/menuData.js', 'utf-8');

if (!content.includes('export const RESTAURANTS')) {
    const restaurantsStr = `
export const RESTAURANTS = [
    {
        id: 'r1',
        name: 'Annur Gowri Mess',
        cuisine: 'South Indian, Biryani, Non-Veg',
        rating: 4.5,
        deliveryTime: '30-40 min',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        tags: ['Biryani', 'Meals', 'South Indian']
    },
    {
        id: 'r2',
        name: 'Sri Krishna Sweets & Veg',
        cuisine: 'Pure Veg, Breakfast, Desserts',
        rating: 4.8,
        deliveryTime: '20-30 min',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        tags: ['Pure Veg', 'Breakfast', 'Idli']
    },
    {
        id: 'r3',
        name: 'Erode Parotta Stall',
        cuisine: 'Parotta, Egg, Fast Food',
        rating: 4.3,
        deliveryTime: '25-35 min',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
        tags: ['Parotta', 'Kothu', 'Egg']
    },
    {
        id: 'r4',
        name: 'Chettinad Adupangarai',
        cuisine: 'Curries, Appam, Meals',
        rating: 4.6,
        deliveryTime: '35-45 min',
        image: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80',
        tags: ['Curries', 'Authentic', 'Meals']
    },
    {
        id: 'r5',
        name: 'Wok & Roll',
        cuisine: 'Chinese, Fried Rice, Noodles',
        rating: 4.2,
        deliveryTime: '25-40 min',
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
        tags: ['Chinese', 'Fast Food', 'Noodles']
    }
];

`;
    content = restaurantsStr + content;
}

const catToRest = {
    'Breakfast': 'r2',
    'Desserts': 'r2',
    'Beverages': 'r2',
    'Idli & Dosa': 'r2',
    'Meals & Biryani': 'r1',
    'Starters': 'r1',
    'Fry': 'r1',
    'Parotta & Breads': 'r3',
    'Egg': 'r3',
    'Appam & Sandhavai': 'r4',
    'Indian Curries': 'r4',
    'Rice & Noodles': 'r5',
    'Chinese': 'r5'
};

const regex = /(category:\s*'([^']+)',.*?image:\s*'[^']+')/g;
let newContent = content.replace(regex, (match, body, category) => {
    // Check if restaurantId already exists
    if (match.includes('restaurantId')) return match;
    
    const restId = catToRest[category] || 'r1';
    return body + `, restaurantId: '${restId}'`;
});

fs.writeFileSync('src/data/menuData.js', newContent, 'utf-8');
console.log('Added restaurants and restaurantIds');
