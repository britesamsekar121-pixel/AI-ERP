import { Router } from 'express';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = Router();
router.get('/', getProducts);
router.post('/', authenticate, authorizeRoles('artisan', 'admin'), createProduct);
router.put('/:id', authenticate, authorizeRoles('artisan', 'admin'), updateProduct);
router.delete('/:id', authenticate, authorizeRoles('artisan', 'admin'), deleteProduct);

export default router;
