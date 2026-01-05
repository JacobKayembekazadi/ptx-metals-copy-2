import React from 'react';
import { Banner, NewsSidebar } from './Shared';
import { ArrowRight } from 'lucide-react';
import { useNavigation } from './NavigationContext';
import { Page } from '../types';

export const NewsArticleW2Drill: React.FC = () => {
    return (
        <div className="w-full bg-white">
            <Banner 
                title="News" 
                image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/12092016/Photo-2024-04-06-3-06-48%E2%80%AFPM-scaled.jpg" 
            />
            <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
                <div className="content w-full lg:w-3/4 space-y-6 text-gray-700 leading-relaxed">
                    <h1 className="text-2xl md:text-3xl font-bold text-[#3e3e3e] leading-snug">
                        PTX METALS LAUNCHES 5,000M DRILL PROGRAM AT W2 COPPER-NICKEL-PGE-GOLD PROJECT AS METALLURGY, GEOPHYSICS, AND INFRASTRUCTURE AGREEMENTS STRENGTHEN OUTLOOK
                    </h1>
                    <div className="text-sm text-gray-500 font-medium">December 1, 2025</div>
                    
                    <p><strong>TORONTO, December 1st, 2025 (NEWSFILE) – PTX Metals Inc. (TSXV: PTX) (OTCQB: PANXF) (Frankfurt: 9PX)</strong> (“<strong>PTX</strong>” or the “<strong>Company</strong>”) is pleased to announce commencement of a 5,000m diamond drilling program at its W2 Copper-Nickel and Platinum-Palladium-Gold (PGE) Project in Ontario, Canada. Drilling is focused on the Central Target with the initial holes targeting the CA1 and AP zones. </p>
                    
                    <p>The objectives of the first phase of the program are to test and delineate known exploratory targets (see press release dated September 4<sup>th</sup>, 2024) with the goal of enhancing the resource estimate, as well as expand the identified mineralized bodies with step-out holes within geologically prospective zones. Through the first phase of drilling, the Company is also targeting and building it’s understanding of the higher-grade zones and possible enrichment within a larger sulfide-bearing envelop previously identified, along with testing geophysical targets. </p>

                    <figure className="my-8">
                        <img 
                            src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/12/01070922/Picture1-FINAL-1.png" 
                            alt="Drill pad location within the CA1 zone of the Central Target" 
                            className="w-full h-auto rounded shadow-sm"
                        />
                        <figcaption className="text-sm text-center text-gray-500 mt-2 italic">Figure 1:  Drill pad location within the CA1 zone of the Central Target and a section of the W225-14 hole targeting the mag anomaly</figcaption>
                    </figure>

                    <p>Drill planning was based on multiple lines of geological evidence, leading to targeting of a never-before-tested geological interpretation of the property which is expected to more precisely guide current and future drilling at the W2 property. Data considered during drill planning includes, but is not limited to, previous PTX and historic drilling cumulating more than a 120 drill holes, the recent 2025 high-resolution magnetic survey and the subsequent 3D inversion model, the electromagnetic survey and the resulting Maxwell Plates. Latest compilation of data and the newest drill holes from PTX show that the mineralization is mainly hosted within a deformed, sulfide-bearing, highly magnetic gabbroic unit, which has been affected by various structural regimes. These previous steps allow significant de-risking for targeting wide mineralized intersections and potential localized massive sulfides zones intercepts.</p>
                    
                    <p>The current work is being conducted and based out of an exploration camp at the property located 60km south of Webequie First Nation (WFN), where various support services at WFN are being used for the W2 Project.</p>

                    <figure className="my-8">
                        <img 
                            src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/12/01074904/picture-1-1024x579.jpg" 
                            alt="Cyr Drilling rig currently drilling at the W2 Project" 
                            className="w-full h-auto rounded shadow-sm"
                        />
                        <figcaption className="text-sm text-center text-gray-500 mt-2 italic">Picture 1:  Cyr Drilling rig currently drilling at the W2 Project</figcaption>
                    </figure>

                    <p>Greg Ferron, CEO & President states: “We are particularly excited to be back drilling at the W2 Project this year with a more extensive program. We have taken significant steps for the Project and for the Company to improve our geological understanding of the deposit, that we are now ready to further test and build on the large exploration target issued in 2024. We are also pleased to be partnering with several professional service providers at W2 including Cyr Drilling, SGS, Haveman, Wisk Air, Webequie First Nations and our internal team. Importantly, with three recent infrastructure announcements in the immediate region including two landmark First Nations agreements with Ontario government, positive progress with metallurgy work and a strong commodity environment, W2 is very well positioned today.”</p>

                    <h3 className="text-lg font-bold text-[#3e3e3e] mt-6">Currently progressing additional activities at the W2 Project:</h3>
                    <p>The Company continues to advance the project increasing knowledge with the preliminary metallurgical results received, highly anticipated impending age dating, paragenesis study, resource modeling and geological 3D interpretations still pending for results. </p>
                    <p>Additionally, a high-resolution topography and orthophoto LIDAR survey was flown by KBM Resources Group and completed on October 25<sup>th</sup> for the Central Target.</p>

                    <div className="bg-gray-50 p-6 rounded border border-gray-200 mt-8 text-sm">
                        <p className="mb-4"><strong>Qualified Person</strong></p>
                        <p>The technical information presented in this news release has been reviewed and approved by Kyle Pedersen, a non-independent qualified person to PTX Metals who is responsible for ensuring that the related technical information provided in this news release is accurate and who act as a “qualified person” (QP) as defined by National Instrument 43-101, Standards of Disclosure for Mineral Projects.</p>
                        
                        <p className="mb-4 mt-4"><strong>About PTX Metals Inc</strong></p>
                        <p>PTX is a mineral exploration company focused on high-quality strategic metals assets in northern Ontario, allowing exposure for shareholders to Copper, Gold, Nickel, and PGEs discoveries. The Province of Ontario is a renowned mining jurisdiction for its abundance of mineral resources and safe jurisdiction.</p>
                        <p>Our corporate objective is to advance our assets, and unveil the potential of two Flagship Projects, the W2 Cu-Ni-PGE located in the strategic Ring of Fire region, and the Shining Tree Gold Project neighbor to other known deposits in the Timmins Gold Camp.</p>
                        <p>PTX’s portfolio of assets was strategically acquired for their geologically favorable attributes, and proximity to established mining companies. </p>
                        <p>PTX is based in Toronto, Canada, with a primary listing on the TSX under the symbol PTX. The Company is also listed in Frankfurt under the symbol 9PF and on the OTCQB in the United States as PANXF.</p>
                        <p>For additional information on PTX, please visit the Company’s website at <a href="https://ptxmetals.com/" className="text-[#e56417] hover:underline">https://ptxmetals.com/</a>.</p>

                        <p className="mb-4 mt-4"><strong>For further information, please contact:</strong></p>
                        <p>Greg Ferron, President and Chief Executive Officer</p>
                        <p>1 (416) 270-5042</p>
                        <p><a href="mailto:gferron@ptxmetals.com" className="text-[#e56417] hover:underline">gferron@ptxmetals.com</a></p>
                    </div>

                    <div className="text-xs text-gray-500 italic mt-8 border-t border-gray-200 pt-4">
                        <p className="mb-2"><strong>Forward-Looking Information</strong></p>
                        <p>This news release contains forward-looking information which is not comprised of historical facts. Forward-looking information is characterized by words such as “plan”, “expect”, “project”, “intend”, “believe”, “anticipate”, “estimate” and other similar words, or statements that certain events or conditions “may” or “will” occur. Forward-looking information involves risks, uncertainties and other factors that could cause actual events, results, and opportunities to differ materially from those expressed or implied by such forward-looking information, including statements regarding the ability of the Company to satisfy the regulatory, stock exchange and commercial closing conditions of Private Placement, and the potential development of mineral resources and mineral reserves which may or may not occur. Factors that could cause actual results to differ materially from such forward-looking information include, but are not limited to, changes in the state of equity and debt markets, fluctuations in commodity prices, delays in obtaining required regulatory or governmental approvals, and general economic and political conditions. Forward looking information in this news release is based on the opinions and assumptions of management considered reasonable as of the date hereof, including that all necessary approvals, including governmental and regulatory approvals, will be received as and when expected. Although the Company believes that the assumptions and factors used in preparing the forward-looking information in this news release are reasonable, undue reliance should not be placed on such information. The Company disclaims any intention or obligation to update or revise any forward-looking information, whether because of new information, future events or otherwise, other than as required by applicable laws. For more information on the risks, uncertainties and assumptions that could cause our actual results to differ from current expectations, please refer to the Company’s public filings available under the Company’s profile at <a href="http://www.sedarplus.ca/" target="_blank" rel="noreferrer noopener nofollow" className="underline">www.sedarplus.ca</a>.</p>
                        <p className="mt-2">This news release does not constitute an offer to sell or a solicitation of an offer to buy nor shall there be any sale of any of the securities in any jurisdiction in which such offer, solicitation or sale would be unlawful, including any of the securities in the United States of America. The securities described herein have not been and will not be registered under the United States Securities Act of 1933, as amended (the “1933 Act”) or any state securities laws and may not be offered or sold within the United States or to, or for account or benefit of, U.S. Persons (as defined in Regulation S under the 1933 Act) unless registered under the 1933 Act and applicable state securities laws, or an exemption from such registration requirements is available.</p>
                        <p className="mt-2">Neither TSX Venture Exchange nor its Regulation Services Provider accepts responsibility for the adequacy or accuracy of this release.</p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <button 
                            onClick={() => window.history.back()} 
                            className="flex items-center text-[#e56417] font-bold hover:underline"
                        >
                            <ArrowRight className="transform rotate-180 mr-2" size={20} />
                            Back to News Releases Index
                        </button>
                    </div>
                </div>
                
                <aside className="w-full lg:w-1/4">
                    <div className="sticky top-24">
                        <NewsSidebar />
                    </div>
                </aside>
            </div>
        </div>
    );
};

export const NewsPage: React.FC = () => {
  const { navigateTo } = useNavigation();
  const news = [
        { date: 'Dec 01, 2025', title: 'PTX METALS LAUNCHES 5,000M DRILL PROGRAM AT W2 COPPER-NICKEL-PGE-GOLD PROJECT AS METALLURGY, GEOPHYSICS, AND INFRASTRUCTURE AGREEMENTS STRENGTHEN OUTLOOK', page: 'news-article-w2-drill' as Page },
        { date: 'Nov 24, 2025', title: 'Green Canada Corporation Announces Proposed Going Public Transaction and Concurrent Acquisition of Marshall Uranium Project from Basin Energy Limited' },
        { date: 'Nov 07, 2025', title: 'PTX Metals Inc. Reports Compilation of Geophysical Data and Ongoing Activities at its W2 Cu-Ni-PGEs Project' },
        { date: 'Oct 15, 2025', title: 'PTX Metals Closes First Tranche of Private Placement' },
        { date: 'Sep 22, 2025', title: 'PTX Metals Announces Strategic Partnership for South Timmins Project' },
    ];

  return (
    <div className="w-full bg-white">
      <Banner title="News" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/home-main-bg-3.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-8">
          {news.map((item, idx) => (
            <div key={idx} className="border-b border-gray-100 pb-8 last:border-0">
              <span className="text-sm text-[#e56417] font-bold uppercase tracking-wide">{item.date}</span>
              <h3 
                className={`text-xl font-bold text-[#3e3e3e] mt-2 mb-3 ${item.page ? 'hover:text-[#e56417] cursor-pointer' : ''} transition-colors`}
                onClick={() => item.page && navigateTo(item.page)}
              >
                {item.title}
              </h3>
              <button 
                onClick={() => item.page && navigateTo(item.page)}
                className="text-sm text-gray-500 underline hover:text-[#e56417]"
              >
                Read Full Release
              </button>
            </div>
          ))}
        </div>
        <aside className="w-full lg:w-1/4">
            <div className="sticky top-24">
                <NewsSidebar />
            </div>
        </aside>
      </div>
    </div>
  );
};