const Pizza = require('../models/Pizza');

// GET /api/pizzas
const getAllPizzas = async (req, res, next) => {
  try {
    const filter = { isAvailable: true };
    if (req.query.category) filter.category = req.query.category;
    const pizzas = await Pizza.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: pizzas.length, pizzas });
  } catch (err) { next(err); }
};

// GET /api/pizzas/:id
const getPizzaById = async (req, res, next) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) return res.status(404).json({ success: false, message: 'Pizza not found.' });
    res.json({ success: true, pizza });
  } catch (err) { next(err); }
};

// POST /api/pizzas  [Admin]
const createPizza = async (req, res, next) => {
  try {
    const pizza = await Pizza.create(req.body);
    res.status(201).json({ success: true, pizza });
  } catch (err) { next(err); }
};

// PUT /api/pizzas/:id  [Admin]
const updatePizza = async (req, res, next) => {
  try {
    const pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!pizza) return res.status(404).json({ success: false, message: 'Pizza not found.' });
    res.json({ success: true, pizza });
  } catch (err) { next(err); }
};

// DELETE /api/pizzas/:id  [Admin]
const deletePizza = async (req, res, next) => {
  try {
    const pizza = await Pizza.findByIdAndDelete(req.params.id);
    if (!pizza) return res.status(404).json({ success: false, message: 'Pizza not found.' });
    res.json({ success: true, message: 'Pizza deleted successfully.' });
  } catch (err) { next(err); }
};

// GET /api/pizzas/admin/all  [Admin] - includes unavailable
const getAllPizzasAdmin = async (req, res, next) => {
  try {
    const pizzas = await Pizza.find().sort({ createdAt: -1 });
    res.json({ success: true, count: pizzas.length, pizzas });
  } catch (err) { next(err); }
};

module.exports = { getAllPizzas, getPizzaById, createPizza, updatePizza, deletePizza, getAllPizzasAdmin };
