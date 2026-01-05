import React from 'react';
import { NavigationProvider, useNavigation } from './components/NavigationContext';
import { Header, Footer } from './components/Layout';
import { Home } from './components/Home';
import { AboutUs } from './components/AboutUs';
import { Management, Board, Advisors } from './components/Corporate';
import { ProjectW2, ProjectShining, ProjectHeenan, ProjectRoyalty } from './components/Projects';
import { StockInfo } from './components/Investors';
import { NewsPage, NewsArticleW2Drill } from './components/News';
import { ContactPage } from './components/Contact';
import { CautionaryNotes } from './components/Legal';

const Main: React.FC = () => {
  const { currentPage } = useNavigation();

  return (
    <div className="font-sans antialiased text-gray-900 bg-white min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {currentPage === 'home' && <Home />}
        {currentPage === 'about-us' && <AboutUs />}
        {currentPage === 'management' && <Management />}
        {currentPage === 'board' && <Board />}
        {currentPage === 'advisors' && <Advisors />}
        {currentPage === 'projects-w2' && <ProjectW2 />}
        {currentPage === 'projects-shining' && <ProjectShining />}
        {currentPage === 'projects-heenan' && <ProjectHeenan />}
        {currentPage === 'projects-royalty' && <ProjectRoyalty />}
        {currentPage === 'investors' && <StockInfo />}
        {currentPage === 'news' && <NewsPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'cautionary' && <CautionaryNotes />}
        {currentPage === 'news-article-w2-drill' && <NewsArticleW2Drill />}
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <NavigationProvider>
      <Main />
    </NavigationProvider>
  );
};

export default App;