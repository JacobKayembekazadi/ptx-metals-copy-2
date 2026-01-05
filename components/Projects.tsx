import React from 'react';
import { Banner } from './Shared';
import { Download } from 'lucide-react';
import { useNavigation } from './NavigationContext';

export const ProjectW2: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <div className="w-full bg-white">
      <Banner title="W2 PROJECT" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/10/08180223/2025-03-11-12-15-46-831.png" />
      
      <div className="relative w-full h-[600px] overflow-hidden flex items-center justify-center">
        <video 
            className="absolute min-w-full min-h-full object-cover"
            autoPlay 
            muted 
            loop 
            playsInline
            src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/10/08180842/W225-10_Video-1.mp4"
        />
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="relative z-10 text-center text-white drop-shadow-lg px-4">
            <p className="text-3xl md:text-5xl font-bold uppercase mb-2">Drilling the Next Large Scale</p>
            <p className="text-3xl md:text-5xl font-bold uppercase">Cu-Ni-PGE in the Ring of Fire</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-8 text-gray-700 leading-relaxed">
          
          <div className="border-l-4 border-[#e56417] pl-6 py-2 bg-gray-50">
            <h2 className="text-2xl font-bold text-[#3e3e3e] uppercase mb-4">Copper – Nickel – PGEs</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Ownership: 100% PTX (1009 claim), option to earn 100% interest (52 claims)</li>
                <li>Location: near Ring of Fire, Ontario, Canada</li>
                <li>Land package: 22,094 ha (220 km<sup>2</sup>)</li>
                <li>Target commodities: Copper-Nickel, PGEs, Gold, Cobalt</li>
                <li>Adjacent to Barrick Gold, Northern Superior Resources, Wyloo</li>
            </ul>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Location and Access</h3>
            <p>W2 is located approximately 475 km northeast of Thunder Bay, 60 km southwest of Ring of Fire Metals’ Eagle’s Nest Mine, and 50 km from the future Webequie Supply Road which will provide a year round connection between the Ring of Fire and the provincial highway network within 5 years. Current access to the project is by winter road originating in Pickle Lake.</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Geology and Mineralization</h3>
            <p>The W2 Project covers the layered mafic-ultramafic Lansdowne House Igneous Complex (“LHIC”) which is highly prospective for copper-nickel (Cu-Ni) and reef-type platinum group element (PGE) deposits. The widespread Cu-Ni-PGE mineralization is delineated in at least seven significant mineralized zones within a 7.5 km long folded corridor. The common thread of strong Cu-Ni-PGE, Cr and Ti-V mineralization in the mafic ultramafic intrusions ringing the Oxford Stull Dome is suggestive of a common source, a very large magmatic system and therefore a potential significant abundance of the metals in each intrusion.</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Exploration History</h3>
            <p>Mineral exploration activity in the area of what is now the W2 Project goes back as far as the early 1900s. It was not until the 1970s, however, that a systematic exploration program was carried out at W2. From 1970-1974 Inco carried out airborne and ground magnetic and electromagnetic surveys and drilled 47 holes in and around W2. In 1992 KWG Resources carried out additional geophysical surveys and drilling. In 2000, Aurora Platinum staked what it called the Lansdowne House property and carried out reconnaissance mapping, ground and airborne geophysical surveys and two significant drill programs. The eastern area of W2 was staked by Temex Resources in the 2000s and an AeroTEM II magnetic and electromagnetic airborne geophysical survey was flown which identified numerous targets that have not been followed up. In total approximately $5 M has been spent on exploration at W2 including 12,265 m of drilling. No significant exploration activity has taken place at W2 since the late 2000s.</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Ownership and Agreements</h3>
            <ul className="list-disc pl-5 space-y-4">
                <li>PTX Metals’ interest in W2 is held through its wholly-owned subsidiary Endurance Elements Inc., which has a 100%-ownership interest in 1009 of the 1061 mining claims at W2. These claims were acquired through a combination of purchase agreements and claim staking and are subject to NSR royalties ranging from 0-2%. Additionally, up to $300,000 in cash and shares may be paid upon certain project milestones being met.</li>
                <li>The remaining 52 mining claims are held through an option agreement between Endurance Elements and two private parties. Pursuant to the agreement, Endurance Elements can earn a 100%-ownership interest in the claims by paying $40,000 and issuing 500,000 shares over three years. These claims are subject to a 1.5% NSR royalty of which 0.5% may be repurchased for $500,000 at any time.</li>
            </ul>
          </div>

          <p className="text-xs text-gray-500 italic mt-8">
            <sup>*CuEq (copper equivalent) has been used to express the combined value of copper, nickel, platinum, palladium and gold as a percentage of copper, and is provided for illustrative purposes only and to provide ease of comparison. No allowances have been made for recovery losses that may occur should mining eventually result. Calculations use metal prices as at June 2023 of US$3.887/lb for copper, $10.388/lb for nickel, US$62.988/g for gold, US$45.742/g for palladium, US$31.598/g for platinum, and US$0.0295/g for cobalt, using the formula CuEq % = Cu % + Ni %x2.672 + Pd g/t x 0.534 + Pt g/t x 0.369 + Au g/t x 0.735 + Co g/t x 0.000345.</sup>
          </p>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-[#3e3e3e] mb-6 uppercase border-b border-gray-200 pb-2">Reports</h3>
            <div className="bg-gray-50 p-6 border border-gray-200 rounded">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <span className="font-medium text-[#3e3e3e]">2024_NI 43-101 Updated Technical Report on the W2 Copper-Nickel-PGE Property</span>
                    <a 
                        href="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/03/07093225/2024-W2-Technical-Report_Final.pdf" 
                        target="_blank" 
                        rel="noreferrer noopener nofollow"
                        className="bg-[#e56417] text-white px-6 py-2 rounded-full text-sm font-bold uppercase hover:bg-[#c9530f] transition-colors flex items-center"
                    >
                        Download <Download size={16} className="ml-2" />
                    </a>
                </div>
                <div className="mt-4 aspect-[4/3] w-full bg-gray-200">
                    <object 
                        data="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/03/07093225/2024-W2-Technical-Report_Final.pdf" 
                        type="application/pdf" 
                        className="w-full h-[500px]"
                        aria-label="Embed of 2024_NI 43-101 Updated Technical Report on the W2 Copper-Nickel-PGE Property."
                    >
                        <p>Unable to display PDF file. <a href="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/03/07093225/2024-W2-Technical-Report_Final.pdf">Download</a> instead.</p>
                    </object>
                </div>
            </div>
          </div>

        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
                Projects
              </h3>
              <ul className="space-y-1">
                <li><button className="w-full text-left py-3 px-4 rounded transition-all duration-200 bg-[#e56417] text-white font-medium shadow-md transform translate-x-1">W2 Cu-Ni-PGE</button></li>
                <li><span className="block w-full text-left py-3 px-4 text-gray-500 font-semibold mt-2">South Timmins Mining</span>
                    <ul className="pl-4 mt-1 space-y-1">
                        <li><button onClick={() => navigateTo('projects-shining')} className="w-full text-left py-2 px-4 rounded text-gray-600 hover:text-[#e56417] text-sm">Shining Tree Gold</button></li>
                        <li><button onClick={() => navigateTo('projects-heenan')} className="w-full text-left py-2 px-4 rounded text-gray-600 hover:text-[#e56417] text-sm">Heenan Mallard Gold</button></li>
                    </ul>
                </li>
                <li><button onClick={() => navigateTo('projects-royalty')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Royalty Portfolio</button></li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const ProjectShining: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <div className="w-full bg-white">
      <Banner title="Shining Tree" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/05104654/STJV-PTX-FNC-Neighbours-265k-no-nameplate-legend-LS-010624-scaled.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-8 text-gray-700 leading-relaxed">
            {/* Intro Box */}
            <div className="bg-gray-50 p-6 rounded border border-gray-100">
                <h2 className="text-2xl font-bold text-[#3e3e3e] mb-4 border-b-2 border-[#e56417] inline-block pb-1">Shining Tree (Gold)</h2>
                <ul className="space-y-2 mt-4">
                    <li><strong>Ownership:</strong> Part of South Timmins Mining JV with Fancamp Exploration (75% Platinex, 25% Fancamp)</li>
                    <li><strong>Location:</strong> Shining Tree, Ontario, Canada</li>
                    <li><strong>Land package:</strong> 23,242 ha (232 km²)</li>
                    <li><strong>Target commodities:</strong> Gold, Silver, Copper</li>
                </ul>
            </div>

            {/* Sections */}
            <div>
                <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Summary</h3>
                <p>The Shining Tree Project is a distict-scale gold property. It covers a large section of the Ridout Tyrrell deformation zone (RTDZ) which trends as far west as Newmont’s Borden Mine, through the area of IAMGOLD’s Cote Gold deposit, and across Aris Gold’s Juby Project.</p>
            </div>

            <hr className="border-gray-200" />

            <div>
                <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Location and Access</h3>
                <p>The Shining Tree property is located near the small town of Shining Tree approximately 100 km southeast of Timmins and 125 km north of Sudbury. Access is via Hwy 560 which runs directly through the property. The property is well serviced with infrastructure and is accessible for exploration 12 months of the year.</p>
            </div>

            <hr className="border-gray-200" />

            <div>
                <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Exploration History</h3>
                <p>Gold was first discovered in Shining Tree in 1911 which led to a gold rush and a proliferation of small, high grade, claim holdings. Many of these, over 30 on the property, were developed underground by shafts and drifts. This first phase of exploration resulted in production from the Ronda Mine, but in 1940 all operations were shut down for the war effort. A land dispute after the war suppressed much of the exploration until 1995. The bulk of the work on the Shining Tree property since that time has been carried out by PTX Metals.</p>
            </div>

            <hr className="border-gray-200" />

            <div>
                <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Geology and Mineralization</h3>
                <div className="space-y-4">
                    <p>The Shining Tree property is underlain by the Ridout-Tyrrell Deformation Zone (RTDZ), which is such a trans-crustal structure, along which several world-class gold deposits are spatially and genetically associated. The Shining Tree property is also centred on the axis of a regional gravity high signifying an area of thick supracrustal rocks and under-plating by oceanic crust. In the Abitibi these associations are conducive to the discovery of major gold deposits. In fact, the Shining Tree property is situated on the strongest gravity anomaly in the entire gold belt of several hundred kilometres length.</p>
                    <p>The RTDZ mainly separates the older Keewatin Volcanic Assemblages (2.704 to 2.760 million years) from the younger Porcupine Assemblages (2.680 to 2.690 million years) in Shining Tree area. The Porcupine Assemblages comprise felsic intrusions, conglomerate and turbidites and calc- alkaline to alkali volcanics. The RTDZ is associated with second and third stage deformation in the area. Several NNW trending regional late faults associated with fourth stage deformation also cross the Shining Tree property and offset the RTDZ six km to the left.</p>
                    <p>Gold mineralization is associated with three or four stages of deformation. A total of 30 prospects and developments on the property have explored principally lode gold deposits on the property with production having been achieved at the Ronda Mine in 1939-1940. Not so well explored but evidenced by the abundance of fine grained gold in glacial till, orogenic gold is believed associated with the RTDZ and associated splay faults. There is significant potential for the property to host one or more Tier 1 gold deposits especially associated with the RTDZ.</p>
                    <p>The property is underlain by an Early Precambrian assemblage of WNW trending, steeply dipping felsic to mafic and ultramafic metavolcanic rocks as well as metasedimentary rocks and alkali metavolcanic rocks of Porcupine age. These rocks are intruded by pre-orogenic feldspar porphyries and hypabyssal diabase dikes and sills of Nipissing Age. The Porcupine aged metasedimentary rocks are believed to have accumulated in a regional rift. Later south to north compressive faulting along the axis of this rift has been identified as the Ridout-Tyrrell Deformation Zone. Major NNW sinistral wrench faults, including the Michiwakenda Lake Fault which crosses the Shining Tree property, are regional in scale. Related subsidiary parallel shears and possible splays carry significant gold mineralization on the Shining Tree property.</p>
                    <p>At least three ages of gold mineralization are known on the property with coarse gold having been found in some of the older vein deposits which are in abundance. The RTDZ mineralization is estimated at 2676.5 to 2677.5 Ga in age and the possibly related Herrick and Ronda Mine deposits are believed associated with the younger transpressive structures.</p>
                </div>
            </div>

            <hr className="border-gray-200" />

            <div>
                <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Ownership and Agreements</h3>
                <p>PTX Metals holds a 100%-ownership interest in the property with approximately 10% of the property subject to NSR royalties ranging between 2-3%. Staking and strategic acquisitions were conducted over several years with expansion of the property including the acquisition of the Skead Holdings, Skead-Ashley Gold Mines, Treasury Metals Goldeye-Leonard, and Ronda Mine properties (Alamos) to bring the Shining Tree property to a current size.</p>
            </div>

        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
                Projects
              </h3>
              <ul className="space-y-1">
                <li><button onClick={() => navigateTo('projects-w2')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">W2 Cu-Ni-PGE</button></li>
                <li><span className="block w-full text-left py-3 px-4 text-[#e56417] font-bold mt-2 bg-white shadow-sm border-l-4 border-[#e56417]">South Timmins Mining</span>
                    <ul className="pl-4 mt-2 space-y-1 border-l border-gray-200 ml-4">
                        <li><button onClick={() => navigateTo('projects-shining')} className="w-full text-left py-2 px-4 rounded font-medium text-[#3e3e3e]">Shining Tree Gold</button></li>
                        <li><button onClick={() => navigateTo('projects-heenan')} className="w-full text-left py-2 px-4 rounded text-gray-500 hover:text-[#e56417] text-sm">Heenan Mallard Gold</button></li>
                    </ul>
                </li>
                <li><button onClick={() => navigateTo('projects-royalty')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Royalty Portfolio</button></li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const ProjectHeenan: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <div className="w-full bg-white">
      <Banner title="Heenan Mallard" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/05104654/STJV-PTX-FNC-Neighbours-265k-no-nameplate-legend-LS-010624-scaled.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-8 text-gray-700 leading-relaxed">
          
          <div className="border-l-4 border-[#e56417] pl-6 py-2 bg-gray-50">
            <h2 className="text-2xl font-bold text-[#3e3e3e] uppercase mb-4">Heeenan and Mallard (Gold)</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Part of the South Timmins Mining JV with Fancamp Exploration (75% Platinex, 25% Fancamp)</li>
                <li>Location: Heenan, Benton, and Mallard townships, Ontario, Canada</li>
                <li>Land package: 390 ha (Heenan), 5,104 ha (Mallard)</li>
                <li>Target commodities: Gold</li>
                <li>Adjacent to Evolution Mining (October Gold property), GFG Resources (Dore Gold property) and IAMGold (Côté Gold mine)</li>
            </ul>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Summary</h3>
            <p>On a regional scale the Heenan and Mallard properties are located within the Swayze greenstone belt, part of the western Abitibi Subprovince. The Swayze greenstone belt is bound o the north by the Nat River granitoid complex, to the west by the Kapuskasing Structural Zone, the south by the Ramsey-Algoma granitoid complex, and the east by the Kenogamissi granitoid complex. Volcanic and sedimentary rocks range in age from 2731 to 2690 Ma, whereas the intrusive rocks range in age from 2740 to 2660 Ma. The volcanic and sedimentary rocks form an upward-facing, upward-yuonging stratigraphic sequence that is complexly folded and faulted (Heather et al, 1996).</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase">Location and Access</h3>
            <p>The Heenan and Mallard properties are located in Heenan, Benton, and Mallard townships approximately 110 km southwest of Timmins and 170 km northwest of Sudbury. The properties can be accessed by truck and ATV through the Mallard and Sultan industrial roads that intersect Highway 144.</p>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-[#3e3e3e] mb-6 uppercase border-b border-gray-200 pb-2">Reports</h3>
            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded border border-gray-100 transition-colors group">
                    <span className="font-medium text-gray-700 group-hover:text-[#e56417]">2020_Heenan_Assessment-Report</span>
                    <a 
                        href="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/02/16170201/2020_Heenan_Assessment-Report.pdf" 
                        target="_blank" 
                        rel="noreferrer noopener nofollow"
                        className="flex items-center text-gray-400 group-hover:text-[#e56417]"
                    >
                        <span className="mr-2 text-sm uppercase font-bold">Download</span>
                        <Download size={20} />
                    </a>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded border border-gray-100 transition-colors group">
                    <span className="font-medium text-gray-700 group-hover:text-[#e56417]">2021_Mallard_Assessment-Report</span>
                    <a 
                        href="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/02/16170201/2021_Mallard_Assessment-Report.pdf" 
                        target="_blank" 
                        rel="noreferrer noopener nofollow"
                        className="flex items-center text-gray-400 group-hover:text-[#e56417]"
                    >
                        <span className="mr-2 text-sm uppercase font-bold">Download</span>
                        <Download size={20} />
                    </a>
                </div>
            </div>
          </div>

        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
                Projects
              </h3>
              <ul className="space-y-1">
                <li><button onClick={() => navigateTo('projects-w2')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">W2 Cu-Ni-PGE</button></li>
                <li><span className="block w-full text-left py-3 px-4 text-[#e56417] font-bold mt-2 bg-white shadow-sm border-l-4 border-[#e56417]">South Timmins Mining</span>
                    <ul className="pl-4 mt-2 space-y-1 border-l border-gray-200 ml-4">
                        <li><button onClick={() => navigateTo('projects-shining')} className="w-full text-left py-2 px-4 rounded text-gray-500 hover:text-[#e56417] text-sm">Shining Tree Gold</button></li>
                        <li><button onClick={() => navigateTo('projects-heenan')} className="w-full text-left py-2 px-4 rounded font-medium text-[#3e3e3e] text-sm">Heenan Mallard Gold</button></li>
                    </ul>
                </li>
                <li><button onClick={() => navigateTo('projects-royalty')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">Royalty Portfolio</button></li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const ProjectRoyalty: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <div className="w-full bg-white">
      <Banner title="Royalty Portfolio" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/01/16170408/projects-bg.jpg" />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 space-y-8 text-gray-700 leading-relaxed">
          
          <p className="text-lg">
            PTX Metals is developing a net smelter return (NSR) royalty portfolio and currently holds royalties on several early-stage gold, PGE, and base metal properties.
          </p>

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase border-b border-gray-200 pb-2">Ontario, Canada</h3>
            <ul className="list-disc pl-5 space-y-3">
                <li><strong>Big Trout Lake (PGE-Ni-Cu-Cr):</strong> 2.5% NSR on 12,080 acres.</li>
                <li><strong>Tib Lake (PGE):</strong> 0.5% NSR on 4 legacy claims held by Lac des Iles Mines Ltd., a wholly-owned subsidiary of North American Palladium Ltd., covering the Tib Lake intrusion.</li>
                <li><strong>MacMurchy Township (Au):</strong> 1% NSR on 33 legacy claims in Shining Tree area held by Golden Harp Resources.</li>
                <li><strong>Ring of Fire (Au-Ni-Cu-PGE-Cr):</strong> 1% NSR on 23 cell claims in Ring of Fire area held by Aurcrest Gold Inc.</li>
                <li>1% NSR on Scattergood project owned by Heritage Mining</li>
                <li>1% NSR on the Muskrat Dam Critical Minerals Project</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4 uppercase border-b border-gray-200 pb-2">Chile</h3>
            <ul className="list-disc pl-5 space-y-3">
                <li><strong>Sonia-Puma (Au-Cu):</strong> 2% NSR on Sonia-Puma claims held by Newmont.</li>
            </ul>
          </div>

        </div>
        <aside className="w-full lg:w-1/4">
          <div className="sticky top-24">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#3e3e3e] uppercase border-b-2 border-[#e56417] pb-2 inline-block">
                Projects
              </h3>
              <ul className="space-y-1">
                <li><button onClick={() => navigateTo('projects-w2')} className="w-full text-left py-3 px-4 rounded transition-all duration-200 text-gray-600 hover:bg-gray-200 hover:text-[#3e3e3e] hover:pl-5">W2 Cu-Ni-PGE</button></li>
                <li><span className="block w-full text-left py-3 px-4 text-gray-500 font-semibold mt-2">South Timmins Mining</span>
                    <ul className="pl-4 mt-1 space-y-1">
                        <li><button onClick={() => navigateTo('projects-shining')} className="w-full text-left py-2 px-4 rounded text-gray-600 hover:text-[#e56417] text-sm">Shining Tree Gold</button></li>
                        <li><button onClick={() => navigateTo('projects-heenan')} className="w-full text-left py-2 px-4 rounded text-gray-600 hover:text-[#e56417] text-sm">Heenan Mallard Gold</button></li>
                    </ul>
                </li>
                <li><button className="w-full text-left py-3 px-4 rounded transition-all duration-200 bg-[#e56417] text-white font-medium shadow-md transform translate-x-1">Royalty Portfolio</button></li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};