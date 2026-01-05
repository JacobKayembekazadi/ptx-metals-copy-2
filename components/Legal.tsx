import React from 'react';
import { Banner } from './Shared';
import { useNavigation } from './NavigationContext';

export const CautionaryNotes: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <div className="w-full bg-white">
      <Banner title="Cautionary Notes" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/01/16170408/projects-bg.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-8 text-gray-700 leading-relaxed">
          
          <h1 className="text-3xl font-bold text-[#3e3e3e] mb-4 border-b-2 border-[#e56417] inline-block pb-2">Cautionary Notes</h1>

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">General</h3>
            <p>Information presented on this website has been prepared by PTX Metals Inc. and should be read in conjunction with the Company’s final listing applications to the TSX Venture Exchange (2005) and Canadian Securities Exchange (2017), its management discussion and analysis documents, and other SEDAR filings. Nothing included on this website constitutes a prospectus or public offering for financing. Interested investors should seek advice from their investment advisors.</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Forward-looking statements</h3>
            <p>Information presented on this website may include “forward-looking statements” which reflect the Company’s expectations with respect to future events and are based on information currently available to the Company. Wherever possible, words such as “may”, “would”, “could”, “will”, “anticipate”, “believe”, “plan”, “expect” and similar expressions have been used to identify these forward-looking statements. Forward-looking statements involve significant known and unknown risks, uncertainties and assumptions. A number of factors could cause actual results, performance or achievements to be materially different from any future results, performance or achievements that may be expressed or implied by such forward-looking statements. Although forward-looking statements on this website are based upon what the Company currently, believes to be reasonable assumptions, the Company cannot assure prospective investors that actual results, performance or achievements will be consistent with these forward-looking statements. These forward-looking statements are made as of the date of addition to this website and the Company does not assume any obligation to update or revise these forward-looking statements to reflect new events or circumstances.</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Qualified Person</h3>
            <p>Technical information presented on this website has been prepared in accordance with the Canadian regulatory requirements set out in National Instrument 43-101. James R. Trusler, Chairman, P.Eng, is a qualified person as defined by National Instrument 43-101 and has reviewed the technical information presented on this website.</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Privacy</h3>
            <p>PTX Metals’ website does not collect any personal information about visitors to this website other than that which is specifically and knowingly provided by you. That personal information will not be transferred to any third party unless otherwise stated at the time of collection. PTX Metals may collect and maintain statistics relating to the number of visits to the website, the types of browsers used and the Internet Protocol Address of the originator. This information is used only for internal purposes. Any questions or concerns relating to the privacy or confidentiality of this website should be directed to PTX Metals at <a href="mailto:info@ptxmetals.com" className="text-[#e56417] hover:underline">info@ptxmetals.com</a>.</p>
          </div>

        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
                Investors
              </h3>
              <ul className="space-y-1">
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Stock Information</button></li>
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Corporate Presentation</button></li>
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Fact Sheet</button></li>
                <li><button onClick={() => navigateTo('investors')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Financial Statements</button></li>
                <li><button className="w-full text-left py-3 px-4 rounded transition-all duration-200 bg-[#e56417] text-white font-medium shadow-md transform translate-x-1">Cautionary Notes</button></li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};