import React from 'react';
import { Banner } from './Shared';
import { Download, ExternalLink } from 'lucide-react';
import { useNavigation } from './NavigationContext';

export const StockInfo: React.FC = () => {
  const { navigateTo } = useNavigation();
  return (
    <div className="w-full bg-white">
      <Banner title="Stock Information" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/01/16170408/projects-bg.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-12">
          
          <h1 className="text-3xl font-bold text-[#3e3e3e] mb-4 border-b-2 border-[#e56417] inline-block pb-2">Stock Information</h1>

          <div className="stock-charts space-y-8">
            {/* Chart Iframe */}
            <div className="w-full bg-gray-50 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <iframe 
                    src="https://feed.adnet.dev/platinexinc/charts-ptx.html" 
                    width="100%" 
                    height="520" 
                    className="stock-chart border-0"
                    title="PTX Stock Chart"
                ></iframe>
            </div>

            {/* Quote Iframe */}
            <div className="w-full bg-gray-50 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <iframe 
                    src="https://feed.adnet.dev/platinexinc/quotes-ptx.html" 
                    width="100%" 
                    height="450" 
                    className="stock-quote border-0"
                    title="PTX Stock Quote"
                ></iframe>
            </div>
          </div>

        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
                Investors
              </h3>
              <ul className="space-y-1">
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 bg-[#e56417] text-white font-medium shadow-md transform translate-x-1">Stock Information</button></li>
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Corporate Presentation</button></li>
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Fact Sheet</button></li>
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Financial Statements</button></li>
                <li><button onClick={() => navigateTo('cautionary')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Cautionary Notes</button></li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

// Keeping original Investors component as placeholder/alternative if needed
export const Investors: React.FC = () => {
    return <StockInfo />;
};