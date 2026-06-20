import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className='relative'>
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export default Layout;
