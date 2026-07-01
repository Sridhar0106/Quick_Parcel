import re
import urllib.parse

with open('src/data/menuData.js', 'r', encoding='utf-8') as f:
    content = f.read()

def replacer(match):
    name = match.group(1)
    prompt = f"Delicious {name} food, restaurant quality photography, dark aesthetic background, 4k resolution"
    encoded_prompt = urllib.parse.quote(prompt)
    new_url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=800&height=600&nologo=true&seed=42"
    return f"name: '{name}'{match.group(2)}image: '{new_url}'"

pattern = re.compile(r"name:\s*'([^']*)'(.*?)image:\s*'[^']*'", re.DOTALL)

new_content = pattern.sub(replacer, content)

with open('src/data/menuData.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated images successfully!")
