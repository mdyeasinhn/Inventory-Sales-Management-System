import { Router } from 'express';
import userRoutes from '../module/user/user.route';
import authRoutes from '../module/auth/auth.route';
import productRoutes from '../module/product/product.route';
import salesRoutes from '../module/sales/sales.route';
import adminRoutes from '../module/admin/admin.route';


const router = Router();

const moduleRoutes = [
  {
    path: '/users',
    route: userRoutes,
  },
  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/product',
    route: productRoutes,
  },
  {
    path: '/sales',
    route: salesRoutes,
  },
  {
    path: '/admin',
    route: adminRoutes,
  },

];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;