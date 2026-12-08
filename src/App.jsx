import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import ReportPage from './pages/ReportPage';
import MatchingResultsPage from './pages/MatchingResultsPage';
import MyMatchesPage from './pages/MyMatchesPage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import NotificationsPage from './pages/NotificationsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/matching-results" element={<MatchingResultsPage />} />
        <Route path="/my-matches" element={<MyMatchesPage />} />
        <Route path="/items/:itemId" element={<ItemDetailsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
