import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import AllAwards from './pages/AllAwards';
import AwardDetail from './pages/AwardDetail';
import GiveAward from './pages/GiveAward';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home
  },
  {
    path: '/all-awards',
    Component: AllAwards
  },
  {
    path: '/award-detail/:id',
    Component: AwardDetail
  },
  {
    path: '/give-award/:id',
    Component: GiveAward
  },
  {
    path: '*',
    Component: () => (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <h1>404 - Страница не найдена</h1>
        <a href="/">Вернуться на главную</a>
      </div>
    )
  }
]);
