export type Page = 
  | 'home' 
  | 'about-us' 
  | 'management' 
  | 'board' 
  | 'advisors' 
  | 'projects-w2' 
  | 'projects-shining' 
  | 'projects-heenan' 
  | 'projects-royalty' 
  | 'investors' 
  | 'news' 
  | 'news-article-w2-drill' 
  | 'contact' 
  | 'cautionary';

export interface NavigationContextType {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}