import { MENU_FRAMES } from '@/data/imageSequence'

export const MENU_CATEGORIES = [
  {
    id: 'daily-meals',
    title: 'Daily Meals',
    items: [
      { name: 'Kerala Meals', description: 'Traditional rice, sambar, thoran, pickle & payasam', price: '₹180', image: MENU_FRAMES[0] },
      { name: 'Fish Meals', description: 'Rice with fresh fish curry, fry & accompaniments', price: '₹250', image: MENU_FRAMES[1] },
      { name: 'Special Meals', description: 'Chef\'s selection of the day\'s finest catch', price: '₹320', image: MENU_FRAMES[2] },
    ],
  },
  {
    id: 'fish-curry',
    title: 'Fish Curry',
    items: [
      { name: 'Meen Curry', description: 'Traditional Kerala fish curry in coconut gravy', price: '₹220', image: MENU_FRAMES[3] },
      { name: 'Chemmeen Curry', description: 'Prawns in spiced coconut milk gravy', price: '₹280', image: MENU_FRAMES[4] },
      { name: 'Ayala Curry', description: 'Mackerel in tangy tamarind-coconut sauce', price: '₹200', image: MENU_FRAMES[5] },
    ],
  },
  {
    id: 'fish-fry',
    title: 'Fish Fry',
    items: [
      { name: 'Karimeen Fry', description: 'Pearl spot marinated in Kerala spices, pan-fried', price: '₹350', image: MENU_FRAMES[6] },
      { name: 'Ayala Fry', description: 'Crispy mackerel with turmeric & pepper', price: '₹180', image: MENU_FRAMES[7] },
      { name: 'Mathi Fry', description: 'Sardines fried to golden perfection', price: '₹150', image: MENU_FRAMES[8] },
    ],
  },
  {
    id: 'seafood',
    title: 'Seafood',
    items: [
      { name: 'Chemmeen Roast', description: 'Tiger prawns roasted with shallots & curry leaves', price: '₹320', image: MENU_FRAMES[9] },
      { name: 'Konju Masala', description: 'Fresh crab in aromatic Kerala masala', price: '₹450', image: MENU_FRAMES[10] },
      { name: 'Special Fish', description: 'Market fresh catch of the day', price: '₹380', image: MENU_FRAMES[11] },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    items: [
      { name: 'Sulaimani', description: 'Traditional spiced black tea', price: '₹40', image: MENU_FRAMES[0] },
      { name: 'Fresh Lime', description: 'Freshly squeezed lime with mint', price: '₹50', image: MENU_FRAMES[1] },
      { name: 'Tender Coconut', description: 'Fresh tender coconut water', price: '₹60', image: MENU_FRAMES[2] },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    items: [
      { name: 'Palada Payasam', description: 'Rice ada in sweet milk & cardamom', price: '₹80', image: MENU_FRAMES[3] },
      { name: 'Sharkkara Payasam', description: 'Jaggery payasam with coconut milk', price: '₹80', image: MENU_FRAMES[4] },
      { name: 'Banana Fry', description: 'Ripe banana coated in jaggery & fried', price: '₹60', image: MENU_FRAMES[5] },
    ],
  },
]
