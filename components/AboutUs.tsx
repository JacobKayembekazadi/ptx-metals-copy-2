import React from 'react';
import { Banner, Sidebar } from './Shared';

export const AboutUs: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <Banner
        title="About Us"
        image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/03/08103835/IMG_0219-scaled.jpg"
      />
      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        <div className="content w-full lg:w-3/4 text-gray-700 leading-relaxed text-lg space-y-6">
          <p>
            PTX is a mineral exploration company focused on high-quality critical minerals projects, including two flagship projects situated in northern Ontario, renowned as a world-class mining jurisdiction for its abundance of mineral resources and investment opportunities. Our corporate objective is to advance the exploration programs towards proving the potential of each asset, which includes the W2 Cu-Ni-PGE and Gold Project and South Timmins Gold Joint Venture Project.
          </p>
          <p>
            PTX’s portfolio of assets offers investors exposure to some of the world’s most valuable metals including gold, as well as essential critical minerals for the clean energy transition: copper, nickel, PGE, and uranium. PTX’s portfolio of assets was strategically acquired for their geologically favorable attributes, and proximity to established mining companies. PTX’s mineral exploration programs are designed by a team of expert geologists with extensive career knowledge gained from their tenure working for global mining companies in northern Ontario and around the world.
          </p>
          <p>
            PTX is based in Toronto, Canada, with a primary listing on the TSX Venture Exchange under the symbol PTX. The Company is also listed in Frankfurt under the symbol 9PF and on the OTCQB in the United States as PANXF.
          </p>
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