import React, { useEffect, useState } from 'react';
import { translateIngredients } from '../utils/translate';
import { X, Utensils, Leaf } from 'lucide-react';

export default function DishDetailModal({ food, onClose, lang = "km", t = {} }) {
  const [translatedIngredients, setTranslatedIngredients] = useState([]);
  useEffect(() => {
    if (!food) { setTranslatedIngredients([]); return undefined; }
    let active = true;
    const original = Array.isArray(food.ingredients) ? food.ingredients : [];
    if (Array.isArray(food.ingredientsEn) && food.ingredientsEn.length === original.length) {
      setTranslatedIngredients(food.ingredientsEn);
    } else {
      translateIngredients(original).then(result => { if (active) setTranslatedIngredients(result); });
    }
    return () => { active = false; };
  }, [food]);
  if (!food) return null;
  const originalIngredients = Array.isArray(food.ingredients) ? food.ingredients : [];
  const isKm = lang === 'km';
  const ingredients = isKm ? originalIngredients : translatedIngredients;
  const categoryNames = t.categories || {};
  const title = isKm ? (food.khmer || food.name) : (food.name || food.khmer);
  return <>
    <div className="overlay" onClick={onClose}/>
    <div className="modal dish-modal">
      <div className="modal-box dish-detail-box">
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={20}/></button>
        <img className="dish-detail-image" src={food.image} alt={food.name}/>
        <span className="section-subtitle">{categoryNames[food.category] || food.category}</span>
        <h2 className="dish-detail-title">{title}</h2>
        <p className="dish-detail-en">{isKm ? food.name : food.khmer}</p>
        <div className="dish-detail-price">{(Number(food.price)||0).toLocaleString()} ៛</div>
        {food.description && <p className="dish-detail-description">{food.description}</p>}
        <div className="dish-ingredients">
          <h3><Leaf size={18}/> {isKm ? "គ្រឿងផ្សំ" : "Ingredients"}</h3>
          {ingredients.length ? <ul>{ingredients.map((item,i)=><li key={i}>{item}</li>)}</ul> : <p>{isKm ? "មិនទាន់មានព័ត៌មានគ្រឿងផ្សំទេ។" : "No ingredient information available."}</p>}
        </div>
        <button className="btn-primary dish-close-btn" onClick={onClose}><Utensils size={16}/> {isKm ? "បិទព័ត៌មានលម្អិត" : "Close Details"}</button>
      </div>
    </div>
  </>;
}
