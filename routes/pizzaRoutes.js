const express = require('express');
const {
  getAllPizzas, getPizzaById, createPizza, updatePizza, deletePizza, getAllPizzasAdmin
} = require('../controllers/pizzaController');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllPizzas);                                      // Public
router.get('/admin/all', verifyToken, isAdmin, getAllPizzasAdmin);  // Admin
router.get('/:id', getPizzaById);                                   // Public
router.post('/', verifyToken, isAdmin, createPizza);                // Admin
router.put('/:id', verifyToken, isAdmin, updatePizza);              // Admin
router.delete('/:id', verifyToken, isAdmin, deletePizza);           // Admin

module.exports = router;
