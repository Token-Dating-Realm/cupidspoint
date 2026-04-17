import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import HomePage from './pages/index';

// Lazy load components for code splitting (except HomePage for instant loading)
const isDevelopment = import.meta.env.MODE === 'development';
const NotFoundPage = isDevelopment ? lazy(() => import('../dev-tools/src/PageNotFound')) : lazy(() => import('./pages/_404'));
const LiveRoomsPage = lazy(() => import('./pages/live/index'));
const LiveRoomPage = lazy(() => import('./pages/live/room/[roomId]'));
const BroadcastPage = lazy(() => import('./pages/live/broadcast'));
const DiscoverPage = lazy(() => import('./pages/profiles/index'));
const ProfileDetailPage = lazy(() => import('./pages/profiles/[profileId]'));
const MatchesPage = lazy(() => import('./pages/profiles/matches'));
const PrivateCallPage = lazy(() => import('./pages/call/[userId]'));
const RealityFeedPage = lazy(() => import('./pages/reality/index'));
const SpeedDatingPage = lazy(() => import('./pages/speed-dating/index'));
const SpeedDatingEventPage = lazy(() => import('./pages/speed-dating/[eventId]'));

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/live',
    element: <LiveRoomsPage />,
  },
  {
    path: '/live/room/:roomId',
    element: <LiveRoomPage />,
  },
  {
    path: '/live/broadcast',
    element: <BroadcastPage />,
  },
  {
    path: '/profiles',
    element: <DiscoverPage />,
  },
  {
    path: '/profiles/:profileId',
    element: <ProfileDetailPage />,
  },
  {
    path: '/profiles/matches',
    element: <MatchesPage />,
  },
  {
    path: '/call/:userId',
    element: <PrivateCallPage />,
  },
  {
    path: '/reality',
    element: <RealityFeedPage />,
  },
  {
    path: '/speed-dating',
    element: <SpeedDatingPage />,
  },
  {
    path: '/speed-dating/:eventId',
    element: <SpeedDatingEventPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/live' | '/live/broadcast';

export type Params = Record<string, string | undefined>;
