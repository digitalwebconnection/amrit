import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './layout/Layout';
import AppRoutes from './routes/AppRoutes';
import QuoteModal from './components/QuoteModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import ErrorBoundary from './components/ErrorBoundary';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);
  return null;
}

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  const openContactModal = (productName?: string) => {
    setSelectedProduct(productName);
    setIsContactOpen(true);
  };

  return (
    <ErrorBoundary>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Layout onOpenContact={() => openContactModal()}>
        <AppRoutes onOpenContact={openContactModal} />
      </Layout>

      <QuoteModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        defaultProduct={selectedProduct}
      />
      <WhatsAppWidget />
    </ErrorBoundary>
  );
}

export default App;
