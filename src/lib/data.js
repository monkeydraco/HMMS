import { supabase } from './supabase';

const MENU_KEY = 'hmb-menu';
const RATINGS_KEY = 'hmb-ratings';
const WASTE_KEY = 'hmb-waste';

const dishes = {
  breakfast: ['Masala omelette', 'Poha & chai', 'Aloo paratha', 'Idli sambar', 'Pancakes & fruit', 'Chole kulche', 'Stuffed dosa'],
  lunch: ['Dal tadka', 'Rajma chawal', 'Paneer lababdar', 'Veg biryani', 'Kadhi pakora', 'Chole rice', 'Sambar rice'],
  snacks: ['Samosa chaat', 'Corn bhel', 'Bread pakora', 'Fruit bowl', 'Maggi bar', 'Sprout salad', 'Lemon tea'],
  dinner: ['Jeera rice & dal', 'Kadai paneer', 'Veg noodles', 'Chana masala', 'Matar mushroom', 'Tandoori roti thali', 'Pav bhaji'],
};

const descriptions = [
  'Comfort food, served with a little hostel optimism.',
  'A filling classic from the mess kitchen.',
  'Freshly plated and ready for a second helping.',
  'A student favourite with a punchy finish.',
];

const isoDate = (date) => date.toISOString().slice(0, 10);

export const getWeekDates = () => {
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
};

export const localMenu = () => getWeekDates().flatMap((date, dateIndex) => (
  ['breakfast', 'lunch', 'snacks', 'dinner'].map((meal, mealIndex) => ({
    id: `local-${isoDate(date)}-${meal}`,
    service_date: isoDate(date),
    meal_type: meal,
    dish_name: dishes[meal][dateIndex],
    description: descriptions[(dateIndex + mealIndex) % descriptions.length],
    is_published: true,
  }))
));

const readLocal = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; }
};
const writeLocal = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export async function fetchMenu() {
  if (!supabase) return { data: localMenu(), source: 'local-preview' };
  const { data, error } = await supabase.from('menu_items').select('*').eq('is_published', true).order('service_date').order('meal_type');
  if (error) throw error;
  return { data: data || [], source: 'supabase' };
}

export async function fetchRatings() {
  if (!supabase) return readLocal(RATINGS_KEY, []);
  const { data, error } = await supabase.from('meal_ratings').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function saveRating(payload) {
  if (!supabase) {
    const ratings = readLocal(RATINGS_KEY, []);
    const duplicate = ratings.some((item) => item.service_date === payload.service_date && item.dish_name === payload.dish_name);
    if (duplicate) throw new Error('You already rated this dish today.');
    const next = { ...payload, id: crypto.randomUUID(), created_at: new Date().toISOString() };
    writeLocal(RATINGS_KEY, [next, ...ratings]);
    return next;
  }
  const { data, error } = await supabase.from('meal_ratings').insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function saveWasteReport(payload) {
  if (!supabase) {
    const reports = readLocal(WASTE_KEY, []);
    const next = { ...payload, id: crypto.randomUUID(), created_at: new Date().toISOString() };
    writeLocal(WASTE_KEY, [next, ...reports]);
    return next;
  }
  const { data, error } = await supabase.from('waste_reports').insert(payload).select().single();
  if (error) throw error;
  return data;
}

export function localRatingCount() { return readLocal(RATINGS_KEY, []).length; }
