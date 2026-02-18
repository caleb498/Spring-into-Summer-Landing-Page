
import React from 'react';
import { Layers, MousePointer, Type, Square, Layout, Smartphone } from 'lucide-react';

export const ElementorBlueprint: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h3 className="flex items-center gap-2 font-bold text-xl mb-4 text-pool-navy">
            <Layout size={20} className="text-pool-cyan" /> 
            Global Styles
          </h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li><strong>Fonts:</strong> Montserrat (Headings, 700/800), Open Sans (Body, 400/600).</li>
            <li><strong>Colors:</strong> Navy (#002855), Cyan (#00AEEF), Gray (#F7FAFC).</li>
            <li><strong>Buttons:</strong> Border Radius 4px, Uppercase, Tracking 0.1em.</li>
            <li><strong>Container:</strong> Boxed width (1140px default).</li>
          </ul>
        </div>
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h3 className="flex items-center gap-2 font-bold text-xl mb-4 text-pool-navy">
            <Smartphone size={20} className="text-pool-cyan" /> 
            Mobile-First Approach
          </h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li><strong>Stacking:</strong> Ensure all multi-column sections stack to 1 column on Mobile.</li>
            <li><strong>Typography:</strong> Reduce H1 by 40% on mobile (e.g. 60px down to 36px).</li>
            <li><strong>Spacing:</strong> Adjust section padding from 100px (Desktop) to 40px (Mobile).</li>
          </ul>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="font-bold text-2xl text-pool-navy border-b pb-2">Section-by-Section Build Plan</h3>
        
        <BlueprintSection 
          title="1. Hero Section" 
          layout="Full Width" 
          widgets="Heading, Text Editor, 2 Buttons (Inner Section), Image (BG Overlay)"
          notes="Use Background Overlay (Gradient) to ensure H1 legibility. Button A: Link to #pricing-form. Button B: Standard link."
        />

        <BlueprintSection 
          title="2. Value Strip" 
          layout="Boxed" 
          widgets="Icon Box (4 Columns)"
          notes="Padding: 50px Top/Bottom. Use Box Shadow on hover for Icon Box widgets."
        />

        <BlueprintSection 
          title="3. Featured Models" 
          layout="Boxed" 
          widgets="Heading, Divider, Inner Section (Grid)"
          notes="Use Image widgets + Headings for Model cards. Create reusable Inner Sections for 2-column model sets."
        />

        <BlueprintSection 
          title="7. Lead Form (The Primary CTA)" 
          layout="Boxed (Max 800px)" 
          widgets="Shortcode widget (Preferred)"
          notes="Option A: Use Shortcode widget with [wpforms id='XYZ'] or [gravityforms id='XYZ']. Option B: Elementor Form widget with Custom ID 'pricing-form'."
        />

        <BlueprintSection 
          title="8. FAQ" 
          layout="Boxed" 
          widgets="Accordion"
          notes="Style: Boxed borders, toggle icon on right side. Color: Pool Navy for active title."
        />
      </div>
    </div>
  );
};

const BlueprintSection: React.FC<{ title: string; layout: string; widgets: string; notes: string }> = ({ title, layout, widgets, notes }) => (
  <div className="border-l-4 border-pool-cyan pl-6 py-4">
    <h4 className="font-bold text-lg mb-2">{title}</h4>
    <p className="text-sm mb-1"><strong>Layout:</strong> {layout}</p>
    <p className="text-sm mb-1"><strong>Widgets:</strong> {widgets}</p>
    <p className="text-sm text-gray-500 italic"><strong>Notes:</strong> {notes}</p>
  </div>
);
