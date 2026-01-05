import React from 'react';
import { useNavigation } from './NavigationContext';
import { Page } from '../types';

export const Banner: React.FC<{ title: string; image: string }> = ({ title, image }) => {
  return (
    <div className="relative h-64 md:h-96 w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-wider border-l-4 border-[#e56417] pl-6">
          {title}
        </h1>
      </div>
    </div>
  );
};

export const Sidebar: React.FC = () => {
  const { currentPage, navigateTo } = useNavigation();

  const links: { id: Page; label: string }[] = [
    { id: 'about-us', label: 'About Us' },
    { id: 'management', label: 'Management' },
    { id: 'board', label: 'Board of Directors' },
    { id: 'advisors', label: 'Technical Advisors' },
  ];

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
        Corporate
      </h3>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.id}>
            <button
              onClick={() => navigateTo(link.id)}
              className={`w-full text-left py-3 px-4 rounded transition-all duration-200 ${
                currentPage === link.id
                  ? 'bg-[#e56417] text-white font-medium shadow-md transform translate-x-1'
                  : 'text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5'
              }`}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const NewsSidebar: React.FC = () => {
  const years = ['2025', '2024', '2023', '2022', '2021', '2020'];

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
        News
      </h3>
      <ul className="space-y-1">
        {years.map((year) => (
          <li key={year}>
            <button className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">
              {year}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const TeamMember: React.FC<{ name: string; title: string; bio?: string }> = ({ name, title, bio }) => (
  <div className="mb-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0">
    <h3 className="text-xl font-bold text-[#3e3e3e]">{name}</h3>
    <p className="text-[#e56417] font-medium mb-4 uppercase text-sm tracking-wide">{title}</p>
    {bio && <p className="text-gray-600 leading-relaxed">{bio}</p>}
  </div>
);