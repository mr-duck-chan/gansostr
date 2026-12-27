import { lazy, Suspense, useEffect, useState } from 'react';
import { ContextCompMainPage, UseContextMainPage } from './Context/ContextMainPage';
import PortfolioExplorer from './components/Explorer/PortfolioExplorer';

const ModalShow = lazy(() => import('./components/Modal/ModalShow'));

function PortfolioModal() {
  const { modalOpen } = UseContextMainPage();
  // Keep the modal mounted after its first open so focus returns to the trigger.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (modalOpen) setMounted(true);
  }, [modalOpen]);
  if (!mounted) return null;
  return <Suspense fallback={null}><ModalShow /></Suspense>;
}

export default function MainPage() {
  return (
    <ContextCompMainPage>
      <PortfolioExplorer />
      <PortfolioModal />
    </ContextCompMainPage>
  );
}
