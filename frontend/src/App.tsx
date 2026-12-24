import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/Layout/SiteLayout';
import { BookingProvider } from './context/BookingContext';
import { SettingsProvider } from './context/SettingsContext';
import { DynamicPage } from './pages/DynamicPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { HomePage } from './pages/HomePage';

export function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <BookingProvider>
          <SiteLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/book-appoinment" element={<Navigate to="/booking" replace />} />
              <Route path="/book-appointment" element={<Navigate to="/booking" replace />} />
              <Route path="/:slug" element={<DynamicPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </SiteLayout>
        </BookingProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}

export default App;
