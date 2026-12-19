import { Router } from 'express';
import { authLimiter, leadLimiter } from '../middleware/rateLimiter';
import adminCmsRoutes from './adminCms';
import adminCrmRoutes from './adminCrm';
import adminEnterpriseRoutes from './adminEnterprise';
import adminSystemRoutes from './adminSystem';
import authRoutes from './auth';
import publicRoutes from './public';

const apiRouter = Router();

apiRouter.use('/auth', authLimiter, authRoutes);
apiRouter.use('/leads', leadLimiter);
apiRouter.use('/admin', adminCmsRoutes);
apiRouter.use('/admin', adminCrmRoutes);
apiRouter.use('/admin', adminEnterpriseRoutes);
apiRouter.use('/admin', adminSystemRoutes);
apiRouter.use('/', publicRoutes);

export default apiRouter;
