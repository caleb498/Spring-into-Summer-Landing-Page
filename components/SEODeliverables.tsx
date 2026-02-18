
import React from 'react';
import { Search } from 'lucide-react';

export const SEODeliverables: React.FC = () => {
  return (
    <div className="bg-pool-cyan/5 p-8 rounded-2xl border border-pool-cyan/20">
      <h3 className="flex items-center gap-2 font-bold text-2xl mb-6 text-pool-navy">
        <Search size={24} className="text-pool-cyan" /> 
        SEO & Marketing Deliverables
      </h3>
      
      <div className="space-y-8">
        <div>
          <h4 className="font-bold text-gray-800 mb-2">Meta Information</h4>
          <div className="bg-white p-4 rounded border font-mono text-sm space-y-4">
            <div>
              <p className="text-xs text-gray-400 mb-1 font-sans uppercase font-bold">Meta Title (61 chars)</p>
              <p>Spring Into Summer Sale: Fiberglass Pools Central Texas | POOL-ology</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1 font-sans uppercase font-bold">Meta Description (158 chars)</p>
              <p>Spring Into Summer Sale! Get a fiberglass pool starting at $49,900. Limited stock available for summer installation. Browse models and get pricing from POOL-ology.</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1 font-sans uppercase font-bold">URL Slug</p>
              <p>/spring-into-summer-pool-sale</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 mb-4">Recommended Images</h4>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
            <li><strong>Hero:</strong> Lifestyle shot of a finished fiberglass pool in a Central Texas backyard (dry-landscaping preferred).</li>
            <li><strong>Value Strip:</strong> Close-up of a pool ladder or clean water.</li>
            <li><strong>Models:</strong> Simple 3D renders or top-down site photos of the Jamaica and Delray shells.</li>
            <li><strong>Inventory:</strong> Real photo of the pool yard with 3-5 shells visible (builds high trust).</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 mb-4">Tracking & Conversions</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded border text-xs">
              <p className="font-bold mb-2">Event: Form Submit</p>
              <p className="text-gray-500">Trigger: GTM Form ID "pricing-form"</p>
              <p className="text-gray-500">Action: Google Ads Conversion</p>
            </div>
            <div className="bg-white p-4 rounded border text-xs">
              <p className="font-bold mb-2">Event: Click-to-Call</p>
              <p className="text-gray-500">Trigger: Mobile header button click</p>
              <p className="text-gray-500">Action: Track as phone lead</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
