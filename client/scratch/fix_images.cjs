const fs = require('fs');

const pools = {
    'Breakfast': ['1630383249896-483b843c4b79', '1589301760014-d929f3979dbc', '1567337710282-00832b415979', '1606491956689-2ea866880c84', '1585937421612-70a008356fbe'],
    'Meals & Biryani': ['1563379091339-03b21ab4a4f8', '1589302168068-964664d93dc0', '1596797038530-2c107229654b', '1633504581786-316c8002b1f9', '1645177628172-a94c1f96e6db', '1631515243349-e0cb75fb8d3a', '1585937421612-70a008356fbe'],
    'Egg': ['1610057099443-fde8c4d50f91', '1623653387945-2fd25214f8fc', '1565557623262-b51c2513a641', '1599021456807-9ef0f31b5fa5', '1604908176997-125f25cc6f3d'],
    'Parotta & Breads': ['1589301760014-d929f3979dbc', '1630383249896-483b843c4b79', '1574484284002-956550f49ea0', '1606491956689-2ea866880c84', '1601050690597-df0568f70950'],
    'Idli & Dosa': ['1589301760014-d929f3979dbc', '1630383249896-483b843c4b79', '1567337710282-00832b415979', '1606491956689-2ea866880c84', '1626777552726-412255401920'],
    'Appam & Sandhavai': ['1567337710282-00832b415979', '1589301760014-d929f3979dbc', '1630383249896-483b843c4b79', '1606491956689-2ea866880c84'],
    'Indian Curries': ['1565557623262-b51c2513a641', '1599021456807-9ef0f31b5fa5', '1604908176997-125f25cc6f3d', '1555126634-114400e99878', '1631452180519-c014fe946bc0'],
    'Rice & Noodles': ['1589302168068-964664d93dc0', '1563379091339-03b21ab4a4f8', '1645177628172-a94c1f96e6db', '1633504581786-316c8002b1f9'],
    'Desserts': ['1579954115545-a95591f28bfc'],
    'Beverages': ['1610128114197-485d933885c5', '1562547256-2c5ee93b60b7'],
    'Starters': ['1610057099443-fde8c4d50f91', '1601050690597-df0568f70950'],
    'Fry': ['1599487405902-3bfb732fb193']
};

const counters = {};

const content = fs.readFileSync('src/data/menuData.js', 'utf-8');

// The current images might be pollinations, let's replace them
const regex = /(category:\s*'([^']+)',\s*name:\s*'([^']*)'.*?image:\s*)'[^']+'/g;

const newContent = content.replace(regex, (match, before, category, name) => {
    const pool = pools[category] || pools['Meals & Biryani'];
    if (!counters[category]) counters[category] = 0;
    
    // Determine an index based on the name length + counter so it feels deterministic but varied
    const idx = (name.length + counters[category]) % pool.length;
    counters[category]++;
    
    const imageId = pool[idx];
    const newUrl = `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=800&q=80`;
    
    return before + `'${newUrl}'`;
});

fs.writeFileSync('src/data/menuData.js', newContent, 'utf-8');
console.log("Reverted images to reliable Unsplash ones!");
