import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  onOpenContact: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onOpenContact }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onOpenContact={onOpenContact} />
      <div className="grow">{children}</div>
      <Footer onOpenContact={onOpenContact} />
    </div>
  );
};

export default Layout;
