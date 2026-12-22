const ingredientDictionary = {
  'សាច់ទា': 'Duck meat', 'ខ្ទឹមស': 'Garlic', 'ទឹកឃ្មុំ': 'Honey', 'គ្រឿងទេស': 'Spices',
  'សាច់ជ្រូក': 'Pork', 'បាយស': 'Steamed rice', 'ត្រសក់': 'Cucumber', 'ទឹកត្រីផ្អែម': 'Sweet fish sauce',
  'គុយទាវ': 'Rice noodles', 'សាច់គោ': 'Beef', 'ឆ្អឹងស៊ុប': 'Soup bones', 'ជី': 'Herbs',
  'បាយ': 'Rice', 'សាច់មាន់': 'Chicken', 'ស៊ុត': 'Egg', 'ការ៉ុត': 'Carrot',
  'ម្ជូរ': 'Sour soup seasoning', 'គល់ស្លឹកគ្រៃ': 'Lemongrass', 'រំដេង': 'Galangal', 'បន្លែ': 'Vegetables',
  'ត្រីស្រស់': 'Fresh fish', 'ក្រូចឆ្មា': 'Lime', 'ម្ទេស': 'Chili', 'កាហ្វេ': 'Coffee',
  'ទឹកដោះគោ': 'Milk', 'ស្ករ': 'Sugar', 'ទឹកកក': 'Ice', 'ក្រូចស្រស់': 'Fresh oranges',
  'ស្ករ (តាមចំណូលចិត្ត)': 'Sugar (optional)'
};
const cache = new Map();
export async function translateKhmerToEnglish(value) {
  const text = String(value || '').trim();
  if (!text) return '';
  if (cache.has(text)) return cache.get(text);
  if (ingredientDictionary[text]) {
    cache.set(text, ingredientDictionary[text]);
    return ingredientDictionary[text];
  }
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=km|en`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Translation service unavailable');
    const data = await response.json();
    const translated = data?.responseData?.translatedText;
    if (translated && data.responseStatus === 200 && translated.toLowerCase() !== text.toLowerCase()) {
      cache.set(text, translated);
      return translated;
    }
  } catch (error) {
    console.warn('Ingredient translation failed:', error);
  }
  return text;
}
export async function translateIngredients(ingredients = []) {
  return Promise.all(ingredients.map(translateKhmerToEnglish));
}
