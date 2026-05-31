/**
 * Seed script — run once to populate sample pizzas and an admin user
 * Usage: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Pizza = require('./models/Pizza');

const pizzas = [
  { name: 'Margherita Classic', description: 'San Marzano tomatoes, fresh mozzarella, basil', price: 249, category: 'Veg', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', isAvailable: true },
  { name: 'Pepperoni Supreme', description: 'Double pepperoni, mozzarella, tomato sauce', price: 349, category: 'Non-Veg', imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', isAvailable: true },
  { name: 'BBQ Chicken', description: 'Grilled chicken, BBQ sauce, red onions, mozzarella', price: 379, category: 'Non-Veg', imageUrl: 'https://images.unsplash.com/photo-1555072956-7758afb20e8f?w=400', isAvailable: true },
  { name: 'Paneer Tikka', description: 'Spiced paneer, bell peppers, onions, mint chutney base', price: 329, category: 'Veg', imageUrl: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400', isAvailable: true },
  { name: 'Truffle Mushroom', description: 'Wild mushrooms, truffle oil, parmesan, arugula', price: 449, category: 'Specialty', imageUrl: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?w=400', isAvailable: true },
  { name: 'Meat Feast', description: 'Pepperoni, sausage, bacon, ham, mozzarella', price: 429, category: 'Non-Veg', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', isAvailable: true },
  { name: 'Garden Fresh', description: 'Zucchini, capsicum, olives, sun-dried tomatoes, feta', price: 299, category: 'Veg', imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', isAvailable: true },
  { name: 'Spicy Arrabbiata', description: 'Spicy arrabbiata sauce, jalapeños, chorizo, basil', price: 389, category: 'Specialty', imageUrl: 'https://images.unsplash.com/photo-1548369937-47519962c11a?w=400', isAvailable: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing
  await Pizza.deleteMany({});
  await User.deleteMany({ email: 'admin@pizzapalace.com' });

  // Create admin
  await User.create({
    name: 'Admin',
    email: 'admin@pizzapalace.com',
    password: 'admin123',
    role: 'admin',
  });

  // Create pizzas
  await Pizza.insertMany(pizzas);

  console.log('✅ Seed complete!');
  console.log('   Admin: admin@pizzapalace.com / admin123');
  mongoose.disconnect();
}

seed().catch(console.error);
