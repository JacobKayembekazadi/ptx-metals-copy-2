import React from 'react';
import { Banner, Sidebar, TeamMember } from './Shared';

export const Management: React.FC = () => {
  const team = [
    { 
        name: "Greg Ferron", 
        title: "President, Chief Executive Officer, Director", 
        bio: "Mr. Ferron has 20 years of mining industry, capital markets and corporate development experience. He has held senior level roles at Laramide Resources Ltd., Treasury Metals Inc., Fancamp Exploration, Omai Gold Mines, TMX Group and Scotiabank. Mr. Ferron has diverse merger and acquisitions experience, including Laramide’s Westwater ISR project acquisition and as CEO of Treasury Metals (now NexGold Mining Corp) led the Goldlund project acquisition, creating one of Canada’s largest gold developers. During his tenure as the CEO at Treasury, he created significant shareholder value." 
    },
    { 
        name: "Cindy Davis", 
        title: "Chief Financial Officer", 
        bio: "Mrs. Cindy Davis possesses over 15 years of experience of providing accounting, financial reporting, regulatory compliance, and management advisory services to publicly listed companies, through Marrelli Support Services Inc. She also serves as the Chief Financial Officer for several publicly listed companies. Mrs. Davis is a Canadian Chartered Professional Accountant and holds a Bachelor of Science degree specializing in Accounting and Economics from the University of West Indies in Jamaica." 
    },
    { 
        name: "Erika Dohring", 
        title: "Head of Technical Development", 
        bio: "Mrs. Dohring holds a M.Sc. in geology and mining engineering from LaSalle Beauvais (France), cumulating more than 10 years of experience in leading and strategically managing exploration projects with a primary focus in precious and base metals. Over the years, Mrs. Dohring has built her expertise across three continents working for junior and major companies, where she excelled at identifying and developing projects from exploration to development, which also led to be involved with some of the major Copper and Gold players in the mining industry." 
    },
    { 
        name: "Joerg Kleinboeck, P.Geo.", 
        title: "Exploration Manager", 
        bio: "Joerg Kleinboeck, P.Geo., a professional geoscientist with 24 years of experience in mineral exploration primarily in Ontario. Notably, he brings extensive years of experience working in the Shining Tree area, and he previously held a role managing exploration programs at Heenan Mallard. The 2023/2024 exploration programs at Shining Tree, Heenan Mallard and W2 Cu Project drill program in 2024 were led by Joerg." 
    },
  ];

  return (
    <div className="w-full bg-white">
      <Banner title="Management" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/03/08103739/Ronda-Stripping-5.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4">
          <h1 className="text-3xl font-bold text-[#3e3e3e] mb-8 border-b-2 border-[#e56417] inline-block pb-2">Management</h1>
          {team.map((member, idx) => <TeamMember key={idx} {...member} />)}
        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </aside>
      </div>
    </div>
  );
};

export const Board: React.FC = () => {
  const directors = [
    { 
        name: "Christophe Vereecke, MBA", 
        title: "Chairman", 
        bio: "Mr. Vereecke is a businessman and entrepreneur based in Paris, with a background in finance, oil and gas, mine royalties and renewable energy (post mining). As an entrepreneur he has been involved in the startup of several businesses including co-founder and former chief financial officer of BOP Energy, a physical oil trading and logistics company operating in Central and Eastern Europe. Mr. Vereecke’s current investment firm has a focus in the extractive industry, mine royalties, and the diamond markets. He has been a director of Treasury Metals Inc. since 2015. Mr. Vereecke holds a GG (Graduate Gemologist) from the GIA in USA and an MBA 2 (Wealth Management & Family Office) from Financia Business School in France." 
    },
    { 
        name: "Greg Ferron", 
        title: "President, Chief Executive Officer, Director", 
        bio: "Mr. Ferron has 20 years of mining industry, capital markets and corporate development experience. He has held senior level roles at Laramide Resources Ltd., Treasury Metals Inc., Fancamp Exploration, Omai Gold Mines, TMX Group and Scotiabank. Mr. Ferron has diverse merger and acquisitions experience, including Laramide’s Westwater ISR project acquisition and as CEO of Treasury Metals (now NexGold Mining Corp) led the Goldlund project acquisition, creating one of Canada’s largest gold developers. During his tenure as the CEO at Treasury, he created significant shareholder value." 
    },
    { 
        name: "Frederico Marques", 
        title: "Director", 
        bio: "Frederico brings over 25 years experience in mining, M&A, legal and corporate experiences to the Board of Directors of PTX. Frederico has worked with several leading mineral exploration and mining companies around the globe, including as an independent director of Sigma Lithium Corp. (from June 2018 until June 2023). As a former partner of major Canadian law firms and in-house counsel at Vale S.A. Frederico worked with early-stage mineral exploration projects and large mining operations in over 20 mining jurisdictions, with a focus in the Americas. Throughout his career, Frederico was involved in over US$30 Billion in M&A, financings, joint ventures and other sophisticated transactions." 
    },
    { 
        name: "Jean-David (“JD”) Moore, M.Sc.", 
        title: "Director", 
        bio: "Jean-David Moore has been a consultant and an advisor to several mineral exploration and development companies for more than fifteen years. He holds large holdings in several mineral exploration companies and has developed a strong resource-focused network of professionals and investors in the sector. Mr. Moore is a director of Fokus Mining Corp. and served as a director of Vanstar Mining Resources Inc., which was acquire by Iamgold Corp. in February 2024. A graduate of Laval University in Forestry Engineering, Mr. Moore holds a master’s degree also from Laval University, in Québec. He is a member of the Order of Forest Engineers of the Province of Québec (OIFQ). As a forestry scientist, he has published more than 75 scientific publications in international journals. JD’s field work as a forestry scientist introduced him to the mineral exploration industry, his research work delved into sensitive environments in the boreal zone in northern Quebec’s Abitibi region." 
    },
    { 
        name: "Sam Kiri, CFA", 
        title: "Director, Head of Audit Committee", 
        bio: "Mr. Kiri has over 20 years of capital markets and asset management experience in North America, Europe, and the Pacific Rim, with a primary focus on the mining and energy sectors. He was an equity analyst for the Scotia Pacific Rim Mutual Fund and one of the founders of Proactive Investors, a global media network which provides information on capital market activities, with considerable focus on the mining sector. In addition, he is involved in cross border capital markets with ASX, and London AIM companies onto the Toronto Stock Exchange. Sam was involved in macro policy research with focus on the impact of geo-politics on the energy and mining sectors. His past and present clients include Medley Global Advisors (US), Zimmerman Adams International (UK), CRU Group (UK) and Roskill/Wood Mackenzie (UK) global research institution specialized in Battery Metals and Industrial Minerals. Mr. Kiri’s education includes a B.Sc. in Mechanical Engineering – (Petroleum Refining)." 
    },
    { 
        name: "Rajesh Sharma", 
        title: "Director", 
        bio: "Mr. Sharma has 25 years of leadership experience in mining, exploration, metals and international trade. He has executive experience in advancing exploration and mining projects including investments, acquisitions, joint ventures, partnerships and running global businesses. Past roles include Executive in Residence at Investissement Quebec, CEO and Board Member of TSMC, Board member of SFPPN, PPP for Port at SFPPN, CEO and Board Member of Black Ginger 461 Pty Ltd, investment arm of Tata for mineral projects in Africa, Board member of exploration company Tata Steel Cote D’Ivoire. Rajesh has management and engineering degrees. He completed a scholarship program on Globalization and Leadership from London School of Economics. He was granted the ICD.D designation by the Institute of Corporate Directors." 
    },
    { 
        name: "James R. Trusler, P.Eng.", 
        title: "Director, Technical Advisor", 
        bio: "Mr. Trusler is a geological engineer with over 45 years of exploration experience with a history of discovery and strategic acquisitions of world class scale gold, uranium and Ni-Cu-PGE deposits. He previously served as Chairman and CEO of the Company. Mr. Trusler has also been the president of J. R. Trusler & Associates (mineral consultant) since 1995." 
    }
  ];

  return (
    <div className="w-full bg-white">
      <Banner title="Board of Directors" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/01/16170408/projects-bg.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4">
          <h1 className="text-3xl font-bold text-[#3e3e3e] mb-8 border-b-2 border-[#e56417] inline-block pb-2">Board of Directors</h1>
          {directors.map((member, idx) => <TeamMember key={idx} {...member} />)}
        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </aside>
      </div>
    </div>
  );
};

export const Advisors: React.FC = () => {
  const w2Committee = [
    { 
        name: "Wes Roberts", 
        title: "Technical Advisor", 
        bio: "Wes Roberts, M.Sc., P.Eng., MBA is a professional mining engineer with over 40 years’ experience specializing in the economic evaluation and development of mineral deposits. Mr. Roberts is a Director of Sparton Resources, Golden Share Resources, Aurum Lake Mining and Canadian Gold Miner. Over his career, Mr. Roberts has gained extensive experience in mineral exploration, mining operations, Project engineering and management as well as diverse mining engineering experience that includes precious metals, base metals, iron ore and industrial minerals. Mr. Roberts has held numerous positions in the mining industry, which include Canada Talc Limited, Derry Michener Booth & Wahl, Davey International, Bharti Engineering, GMP Securities, Inco Ltd, Breakwater Resources Ltd (VP Corporate Development), VP Mining to Heenan Blaikie LLP, and Mineral Engineering Consultant with Dorsey & Whitney LLP, and most recently as Co-Chair Technical Committee at Sigma Lithium. Since 2011, as a consultant, he has actively advised and represented the Inuit Regional Associations of the Territory of Nunavut, (Arctic, Canada) and several Ontario based First Nations. Mr. Roberts holds a B.Sc. (Mining Engineering) and M.Sc. (Mining Engineering) from Queen’s University, and an M.B.A. (Finance) from the Schulich School of Business (York University)." 
    },
    { 
        name: "Dr. James Mungall", 
        title: "Technical Advisor", 
        bio: "Dr. James (Jim) Mungall, P.Geo., a recognized world expert in the study of magmatic Ni-Cu-PGE deposits, will be joining the W2 Technical Committee. Jim has significant experience in the Ring of Fire, having served as Noront Resources’ Chief Geologist in the early days of discovery at Eagle’s Nest. He is now Professor of Earth Sciences at Carleton University where he teaches and studies mineral deposits." 
    },
    { 
        name: "Ike Osmani, P.Geo.", 
        title: "Technical Advisor", 
        bio: "Mr. Osmani is a professional geologist with an MSc degree in geology and geophysics from The University of Windsor and a member of the Association of Professional Engineers and Geoscientists of British Columbia. He has 35 years of experience in field-based mineral exploration as well as resource development and research encompassing geological mapping, geophysical data interpretation, diamond drill program supervision, core logging, field project planning and supervision, and preparation of NI 43-101 technical reports as a Qualified Person (“QP”). Mr. Osmani has experience with many mineral deposit types in the Precambrian Shield of Canada and internationally, including lode gold, magmatic copper-nickel-PGE, VMS, banded iron formation, manganese, rare-earth elements, and lithium-rich, rare element pegmatites. Mr. Osmani co-developed and published a shear-hosted gold model for far northwestern Ontario and is credited with developing a NI43-101-compliant gold resource of about a million ounces (Indicated and Inferred categories) in 2011 for the Foundation Resources’ Coldstream Project in Shebandowan Greenstone Belt (now owned by Goldshore Resources). He also discovered Titanium-Vanadium mineralization while exploring and developing a magmatic Ni-Cu-PGE deposit in 2001 on Aurora Platinum Corporation’s Lansdowne House property (now Platinex’s W2 property)." 
    },
    { 
        name: "Dave Bell", 
        title: "Technical Advisor", 
        bio: "With 25 years of experience in community engagement, government relations, and environmental permitting Dave brings significant knowledge and experience to the team. This includes as former Director of Environment at Wyloo Metals (Canada) and project management at the Impact Assessment Agency of Canada and the Ontario Ministry of Environment Conservation and Parks. Dave has worked on permitting and engagement of mineral exploration, mine development and reclamation projects across Canada with a focus in the region PTX operates. Throughout his career Dave has been involved in more than 100 environmental assessments of energy, mining and infrastructure projects." 
    }
  ];

  const southTimminsCommittee = [
    { 
        name: "Wes Roberts", 
        title: "Technical Advisor", 
        bio: "Wes Roberts, M.Sc., P.Eng., MBA is a professional mining engineer with over 40 years’ experience specializing in the economic evaluation and development of mineral deposits. Mr. Roberts is a Director of Sparton Resources, Golden Share Resources, Aurum Lake Mining and Canadian Gold Miner. Over his career, Mr. Roberts has gained extensive experience in mineral exploration, mining operations, Project engineering and management as well as diverse mining engineering experience that includes precious metals, base metals, iron ore and industrial minerals. Mr. Roberts has held numerous positions in the mining industry, which include Canada Talc Limited, Derry Michener Booth & Wahl, Davey International, Bharti Engineering, GMP Securities, Inco Ltd, Breakwater Resources Ltd (VP Corporate Development), VP Mining to Heenan Blaikie LLP, and Mineral Engineering Consultant with Dorsey & Whitney LLP, and most recently as Co-Chair Technical Committee at Sigma Lithium. Since 2011, as a consultant, he has actively advised and represented the Inuit Regional Associations of the Territory of Nunavut, (Arctic, Canada) and several Ontario based First Nations. Mr. Roberts holds a B.Sc. (Mining Engineering) and M.Sc. (Mining Engineering) from Queen’s University, and an M.B.A. (Finance) from the Schulich School of Business (York University)." 
    },
    { 
        name: "Charles Tarnocai", 
        title: "Technical Advisor", 
        bio: "Mr. Tarnocai has a strong technical background with extensive experience in mining and mineral exploration. Mr. Tarnocai’s past roles include, member of the board of directors of GT Gold Corp, Vice President, Corporate Development for Alamos Gold and Chief Geologist with Oro Gold Resources Ltd. Mr. Tarnocai holds a Ph.D in geological sciences from the University of Ottawa." 
    },
    { 
        name: "Erika Dohring", 
        title: "Head of Technical Development", 
        bio: "Mrs. Dohring holds a M.Sc. in geology and mining engineering from LaSalle Beauvais (France), cumulating more than 10 years of experience in leading and strategically managing exploration projects with a primary focus in precious and base metals. Over the years, Mrs. Dohring has built her expertise across three continents working for junior and major companies, where she excelled at identifying and developing projects from exploration to development, which also led to be involved with some of the major Copper and Gold players in the mining industry." 
    }
  ];

  return (
    <div className="w-full bg-white">
      <Banner title="Technical Advisors" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/01/16170408/projects-bg.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4">
          <h1 className="text-3xl font-bold text-[#3e3e3e] mb-8 border-b-2 border-[#e56417] inline-block pb-2">Technical Advisors</h1>
          
          <h2 className="text-2xl font-bold text-[#3e3e3e] mb-6 mt-4">W2 Project Technical Committee</h2>
          {w2Committee.map((member, idx) => <TeamMember key={`w2-${idx}`} {...member} />)}

          <h2 className="text-2xl font-bold text-[#3e3e3e] mb-6 mt-12">South Timmins Technical Committee</h2>
          {southTimminsCommittee.map((member, idx) => <TeamMember key={`st-${idx}`} {...member} />)}
        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </aside>
      </div>
    </div>
  );
};