const fs = require('fs');

const content = fs.readFileSync('src/data/menuData.js', 'utf-8');

const regex = /name:\s*'([^']*)'(.*?)image:\s*'[^']*'/g;
const newContent = content.replace(regex, (match, name, middle) => {
    const prompt = `Delicious ${name} food, restaurant quality photography, dark aesthetic background, 4k resolution`;
    const encodedPrompt = encodeURIComponent(prompt);
    const newUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true&seed=42`;
    return `name: '${name}'${middle}image: '${newUrl}'`;
});

fs.writeFileSync('src/data/menuData.js', newContent, 'utf-8');
console.log("Updated images successfully!");
