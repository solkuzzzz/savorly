import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BackBtn } from '../components/Shared';
import { CATEGORIES } from '../data';

const FOOD_EMOJIS = ['🍽️', '🥗', '🍜', '🍛', '🥘', '🍲', '🥩', '🍣', '🧆', '🍱', '🥙', '🫘'];

export function AddRecipeView({ onBack, onAdd, accent, accentLight }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('dinner');
  const [time, setTime] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [servings, setServings] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState([{ name: '', amount: '' }]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [photoEmoji, setPhotoEmoji] = useState('🍽️');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Recipe name is required';
    if (!time || isNaN(time) || +time <= 0) e.time = 'Enter valid cook time in minutes';
    if (!servings || isNaN(servings) || +servings <= 0) e.servings = 'Enter number of servings';
    if (!description.trim()) e.description = 'Add a short description';
    if (ingredients.every((i) => !i.name.trim())) e.ingredients = 'Add at least one ingredient';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSubmitted(true);
    const newRecipe = {
      id: Date.now(), name: name.trim(), category,
      time: +time, difficulty, servings: +servings, rating: null,
      description: description.trim(),
      thumbBg: accentLight,
      img: `https://picsum.photos/id/${Math.floor(Math.random() * 200) + 100}/400/300`,
      ingredients: ingredients.filter((i) => i.name.trim()).map((i) => ({ name: i.name, amount: i.amount, tags: [] })),
      trending: false, fromTelegram: false,
    };
    setTimeout(() => { onAdd(newRecipe); }, 1000);
  };

  const updateIngredient = (i, field, val) => {
    setIngredients((prev) => prev.map((item, idx) => idx === i ? { ...item, [field]: val } : item));
  };

  const fieldStyle = (err) => ({
    width: '100%', padding: '10px 12px', border: `1.5px solid ${err ? '#E53935' : '#E5E5E5'}`,
    borderRadius: 11, fontSize: 13, outline: 'none', color: '#1A1A1A', background: '#FAFAFA',
  });

  if (submitted) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff', gap: 12 }}>
        <div style={{ fontSize: 60, marginBottom: 8 }}>🎉</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#1A1A1A' }}>Recipe added!</div>
        <div style={{ fontSize: 14, color: '#999', textAlign: 'center', padding: '0 32px' }}>
          "{name}" has been added to your recipes.
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #F2F2F2', flexShrink: 0 }}>
        <BackBtn onBack={onBack} />
        <div style={{ fontSize: 18, fontWeight: 800, color: '#1A1A1A' }}>Add Recipe</div>
        <button onClick={handleSubmit} style={{
          marginLeft: 'auto', background: accent, color: '#fff',
          border: 'none', borderRadius: 10, padding: '7px 16px',
          fontSize: 13, fontWeight: 700, cursor: 'pointer',
        }}>Publish</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        {/* Photo area */}
        <div style={{ marginBottom: 18 }}>
          <div
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            style={{
              height: 140, background: accentLight, borderRadius: 16,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', border: `2px dashed ${accent}`, gap: 8, marginBottom: showEmojiPicker ? 10 : 0,
            }}
          >
            <span style={{ fontSize: 52 }}>{photoEmoji}</span>
            <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>Tap to change cover</span>
          </div>
          {showEmojiPicker && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 0' }}>
              {FOOD_EMOJIS.map((e) => (
                <span key={e} onClick={() => { setPhotoEmoji(e); setShowEmojiPicker(false); }}
                  style={{ fontSize: 28, cursor: 'pointer', padding: 4, borderRadius: 8, background: photoEmoji === e ? accentLight : 'transparent' }}>{e}</span>
              ))}
            </div>
          )}
        </div>

        {/* Name */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Recipe Name *</div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Grandma's Lasagna"
            style={fieldStyle(errors.name)} />
          {errors.name && <div style={{ fontSize: 11, color: '#E53935', marginTop: 4 }}>{errors.name}</div>}
        </div>

        {/* Category + Difficulty */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Category</div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ ...fieldStyle(false), appearance: 'none' }}>
              {CATEGORIES.slice(0, 7).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Difficulty</div>
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ ...fieldStyle(false), appearance: 'none' }}>
              {['Easy', 'Medium', 'Hard'].map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        {/* Time + Servings */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Cook Time (min) *</div>
            <input type="number" value={time} onChange={(e) => setTime(e.target.value)} placeholder="30" style={fieldStyle(errors.time)} />
            {errors.time && <div style={{ fontSize: 11, color: '#E53935', marginTop: 4 }}>{errors.time}</div>}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Servings *</div>
            <input type="number" value={servings} onChange={(e) => setServings(e.target.value)} placeholder="4" style={fieldStyle(errors.servings)} />
            {errors.servings && <div style={{ fontSize: 11, color: '#E53935', marginTop: 4 }}>{errors.servings}</div>}
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Description *</div>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your recipe in a few words…" rows={3}
            style={{ ...fieldStyle(errors.description), resize: 'none', lineHeight: 1.5 }} />
          {errors.description && <div style={{ fontSize: 11, color: '#E53935', marginTop: 4 }}>{errors.description}</div>}
        </div>

        {/* Ingredients */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#1A1A1A', marginBottom: 10 }}>Ingredients</div>
          {errors.ingredients && <div style={{ fontSize: 11, color: '#E53935', marginBottom: 8 }}>{errors.ingredients}</div>}
          {ingredients.map((ing, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
              <input value={ing.name} onChange={(e) => updateIngredient(i, 'name', e.target.value)}
                placeholder="Ingredient" style={{ ...fieldStyle(false), flex: 2 }} />
              <input value={ing.amount} onChange={(e) => updateIngredient(i, 'amount', e.target.value)}
                placeholder="Amount" style={{ ...fieldStyle(false), flex: 1 }} />
              {ingredients.length > 1 && (
                <button onClick={() => setIngredients((prev) => prev.filter((_, idx) => idx !== i))} style={{
                  width: 30, height: 30, borderRadius: 8, background: '#FFF0F0',
                  border: 'none', color: '#E53935', cursor: 'pointer', fontSize: 16, flexShrink: 0,
                }}>×</button>
              )}
            </div>
          ))}
          <button onClick={() => setIngredients((prev) => [...prev, { name: '', amount: '' }])} style={{
            display: 'flex', alignItems: 'center', gap: 6, background: accentLight,
            border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13,
            fontWeight: 600, color: accent, cursor: 'pointer', marginTop: 4,
          }}>+ Add ingredient</button>
        </div>
      </div>
    </div>
  );
}

AddRecipeView.propTypes = {
  onBack: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
  accentLight: PropTypes.string.isRequired,
};
