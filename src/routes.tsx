import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import CheckoutPage from './pages/Checkout';
import WaitingPage from './pages/Waiting';
import AdminPage from './pages/Admin';
import SuccessPage from './pages/Success';
import RejectedPage from './pages/Rejected';
import OtpPage from './pages/Otp';

const rootRoute = createRootRoute({
  component: () => <div className="font-sans" />
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CheckoutPage
});

const waitingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/waiting/$orderId',
  component: WaitingPage
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPage
});

const successRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/success',
  component: SuccessPage
});

const rejectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/rejected',
  component: RejectedPage
});

const otpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/otp/$orderId',
  component: OtpPage
});

const routeTree = rootRoute.addChildren([
  checkoutRoute,
  waitingRoute,
  adminRoute,
  successRoute,
  rejectedRoute,
  otpRoute
]);

export const router = createRouter({ routeTree });