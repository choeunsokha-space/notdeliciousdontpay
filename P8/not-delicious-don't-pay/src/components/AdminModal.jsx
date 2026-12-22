import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { translateIngredients } from '../utils/translate';

export default function AdminModal({ isOpen, onClose, menuItems, onAddFood, onDeleteFood, lang = 'km' }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [khmer, setKhmer] = useState('');
  const [category, setCategory] = useState('Breakfast');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  if (!isOpen) return null;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const ingredientList = ingredients.split(',').map(x => x.trim()).filter(Boolean);
      const ingredientsEn = await translateIngredients(ingredientList);
      onAddFood({
        id: Date.now(), name: name.trim(), khmer: khmer.trim(), category,
        price: Number(price), image: image.trim(),
        ingredients: ingredientList, ingredientsEn,
        description: description.trim()
      });
      setName(''); setKhmer(''); setPrice(''); setImage('');
      setIngredients(''); setDescription(''); setShowAddForm(false);
    } finally {
      setIsSaving(false);
    }
  };
  return <>
    <div className="overlay" onClick={onClose}/>
    <div className="modal">
      <div className="modal-box admin-box">
        <button className="modal-close" onClick={onClose}><X size={20}/></button>
        <span className="section-subtitle">Management</span>
        <div className="admin-header">
          <h3 style={{fontSize:24,fontWeight:800}}>Admin Dashboard</h3>
          <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}><Plus size={16}/> Add Food</button>
        </div>
        {showAddForm && <div className="admin-form-card">
          <h4 style={{marginBottom:14}}>បន្ថែមមុខម្ហូបថ្មី</h4>
          <form onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="form-group"><label>Food Name (English)</label><input value={name} onChange={e=>setName(e.target.value)} required placeholder="e.g. Lok Lak"/></div>
              <div className="form-group"><label>ឈ្មោះម្ហូប (ខ្មែរ)</label><input value={khmer} onChange={e=>setKhmer(e.target.value)} required placeholder="ឡុកឡាក់"/></div>
            </div>
            <div className="form-row-2">
              <div className="form-group"><label>Category</label><select value={category} onChange={e=>setCategory(e.target.value)}>
                <option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>Drinks</option>
              </select></div>
              <div className="form-group"><label>Price (KHR)</label><input type="number" min="0" value={price} onChange={e=>setPrice(e.target.value)} required placeholder="15000"/></div>
            </div>
            <div className="form-group"><label>Image URL</label><input value={image} onChange={e=>setImage(e.target.value)} required placeholder="https://..."/></div>
            <div className="form-group"><label>គ្រឿងផ្សំ (បំបែកដោយសញ្ញាក្បៀស , )</label><small style={{display:'block',color:'var(--text-muted)',marginBottom:6}}>ប្រព័ន្ធនឹងបកប្រែគ្រឿងផ្សំទៅអង់គ្លេសដោយស្វ័យប្រវត្តិ</small><textarea rows="3" value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="សាច់គោ, ខ្ទឹមស, ម្រេច, ប្រេងខ្យង"/></div>
            <div className="form-group"><label>ការពិពណ៌នាមុខម្ហូប</label><textarea rows="2" value={description} onChange={e=>setDescription(e.target.value)} placeholder="ពណ៌នាអំពីមុខម្ហូប..."/></div>
            <div style={{display:'flex',justifyContent:'flex-end',gap:10}}>
              <button type="button" className="tab-btn" onClick={()=>setShowAddForm(false)}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={isSaving}>{isSaving ? 'កំពុងបន្ថែម...' : 'Save Food'}</button>
            </div>
          </form>
        </div>}
        <h4 style={{marginBottom:14}}>Menu Items ({menuItems.length})</h4>
        {menuItems.map(item=><div className="admin-list-item" key={item.id}>
          <div className="admin-item-left"><img src={item.image} alt={item.name}/><div>
            <div style={{fontWeight:700,fontSize:14}}>{item.khmer} ({item.name})</div>
            <div style={{fontSize:12,color:'var(--text-muted)'}}>{item.category} • {(Number(item.price)||0).toLocaleString()} ៛</div>
          </div></div>
          <button className="close-btn" style={{color:'#ef4444'}} onClick={()=>onDeleteFood(item.id)} title="Delete"><Trash2 size={17}/></button>
        </div>)}
      </div>
    </div>
  </>;
}
