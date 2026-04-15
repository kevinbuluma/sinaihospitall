import { SinaiLogo, SinaiFullBranding } from "@/components/SinaiLogo";

const BrandingShowcase = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-slate-950 py-20">
      <div className="container mx-auto px-6 space-y-20">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="font-display text-5xl font-bold mb-4">
            Sinai <span className="text-gradient">Hospital</span> Brand Assets
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional visual identity and design system for modern healthcare excellence
          </p>
        </div>

        {/* Logo Showcase */}
        <section className="glass rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-12">Primary Logo</h2>
          
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-background rounded-lg flex items-center justify-center">
                <SinaiLogo size="lg" />
              </div>
              <span className="text-sm text-muted-foreground">Large (64px)</span>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-background rounded-lg flex items-center justify-center">
                <SinaiLogo size="md" />
              </div>
              <span className="text-sm text-muted-foreground">Medium (48px)</span>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-background rounded-lg flex items-center justify-center">
                <SinaiLogo size="sm" />
              </div>
              <span className="text-sm text-muted-foreground">Small (32px)</span>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-slate-900 rounded-lg flex items-center justify-center">
                <SinaiLogo size="md" />
              </div>
              <span className="text-sm text-muted-foreground">On Dark BG</span>
            </div>
          </div>

          <div className="bg-background/50 rounded-lg p-8">
            <h3 className="font-semibold mb-4">Logo Features</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>✓ Professional shield design symbolizing protection</li>
              <li>✓ Medical cross representing healthcare excellence</li>
              <li>✓ Modern gradient effects with glow accents</li>
              <li>✓ Scalable SVG format for any resolution</li>
              <li>✓ Primary gradient: #06d6a0 → #00b896</li>
            </ul>
          </div>
        </section>

        {/* Full Branding Showcase */}
        <section className="glass rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-12">Full Brand Identity</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass rounded-lg p-6">
              <SinaiFullBranding size="sm" />
            </div>
            
            <div className="glass rounded-lg p-8">
              <SinaiFullBranding size="md" />
            </div>
            
            <div className="glass rounded-lg p-10 bg-gradient-to-br from-primary/10 to-background">
              <SinaiFullBranding size="lg" tagline="Excellence in Healthcare" />
            </div>
          </div>
        </section>

        {/* Hero Illustrations */}
        <section className="glass rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-12">Hero & Featured Illustrations</h2>
          
          <div className="space-y-8">
            {/* Hospital Building Hero */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Hospital Complex - Hero Section</h3>
              <p className="text-sm text-muted-foreground">Main landing page hero background featuring modern hospital architecture</p>
              <div className="rounded-lg overflow-hidden border border-primary/20 bg-black/30 min-h-72">
                <img 
                  src="/hero-illustration.svg" 
                  alt="Hospital Complex Illustration" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>

            {/* Medical Team */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Medical Team - Staff Section</h3>
              <p className="text-sm text-muted-foreground">Professional healthcare team illustration with diverse medical professionals</p>
              <div className="rounded-lg overflow-hidden border border-primary/20 bg-black/30 min-h-72">
                <img 
                  src="/medical-team.svg" 
                  alt="Medical Team Illustration" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>

            {/* Medical Equipment */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Medical Equipment - Services Section</h3>
              <p className="text-sm text-muted-foreground">Healthcare equipment and diagnostic tools detailed illustrations</p>
              <div className="rounded-lg overflow-hidden border border-primary/20 bg-black/30 min-h-72">
                <img 
                  src="/medical-equipment.svg" 
                  alt="Medical Equipment Illustration" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>

            {/* Patient Care */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Patient Care Scenarios - General Services</h3>
              <p className="text-sm text-muted-foreground">Patient care, doctor consultations, and modern digital healthcare representation</p>
              <div className="rounded-lg overflow-hidden border border-primary/20 bg-black/30 min-h-60">
                <img 
                  src="/placeholder.svg" 
                  alt="Patient Care Illustration" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Color Palette */}
        <section className="glass rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-12">Brand Color Palette</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-3">
              <div className="w-full h-32 rounded-lg bg-gradient-to-br from-[#06d6a0] to-[#00b896] border border-primary/20"></div>
              <div>
                <p className="font-semibold">Primary Green</p>
                <p className="text-xs text-muted-foreground">#06d6a0 → #00b896</p>
                <p className="text-xs text-muted-foreground mt-1">Healing & Growth</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="w-full h-32 rounded-lg bg-[#38bdf8] border border-primary/20"></div>
              <div>
                <p className="font-semibold">Secondary Blue</p>
                <p className="text-xs text-muted-foreground">#38bdf8</p>
                <p className="text-xs text-muted-foreground mt-1">Trust & Care</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="w-full h-32 rounded-lg bg-gradient-to-br from-[#1a2744] to-[#0d1b2a] border border-primary/20"></div>
              <div>
                <p className="font-semibold">Dark Navy</p>
                <p className="text-xs text-muted-foreground">#1a2744 → #0d1b2a</p>
                <p className="text-xs text-muted-foreground mt-1">Professional Base</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="w-full h-32 rounded-lg bg-gradient-to-br from-[#0f172a] to-[#1e3a5f] border border-primary/20"></div>
              <div>
                <p className="font-semibold">Background</p>
                <p className="text-xs text-muted-foreground">#0f172a → #1e3a5f</p>
                <p className="text-xs text-muted-foreground mt-1">Modern Depth</p>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <section className="glass rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-12">Usage Guidelines</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Logo Usage</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Navigation bars and headers</li>
                <li>✓ Document headers and footers</li>
                <li>✓ Social media profiles</li>
                <li>✓ Email signatures</li>
                <li>✓ Favicon and app icons</li>
                <li>✓ Minimum size: 32px</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Hero Images</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Landing page hero sections</li>
                <li>✓ Department banners</li>
                <li>✓ Marketing materials</li>
                <li>✓ Social media promotions</li>
                <li>✓ Printed materials</li>
                <li>✓ Recommended width: 1200px+</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Team Images</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Staff directory pages</li>
                <li>✓ About us sections</li>
                <li>✓ Department highlights</li>
                <li>✓ Annual reports</li>
                <li>✓ Marketing campaigns</li>
                <li>✓ Represents diversity</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Illustration Assets</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Equipment showcases</li>
                <li>✓ Service descriptions</li>
                <li>✓ Educational content</li>
                <li>✓ Process explanations</li>
                <li>✓ Patient education</li>
                <li>✓ Professional materials</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Implementation */}
        <section className="glass rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-8">Implementation</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-4">Using Logo Component</h3>
              <pre className="bg-background/50 p-4 rounded-lg overflow-x-auto text-xs text-muted-foreground">
{`import { SinaiLogo, SinaiFullBranding } from "@/components/SinaiLogo";

// Icon only
<SinaiLogo size="md" />

// Full branding
<SinaiFullBranding size="lg" tagline="Quality Healthcare" />`}
              </pre>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Using Hero Images</h3>
              <pre className="bg-background/50 p-4 rounded-lg overflow-x-auto text-xs text-muted-foreground">
{`// Hospital hero
<img src="/hero-illustration.svg" alt="Hospital" />

// Medical team
<img src="/medical-team.svg" alt="Our Team" />

// Equipment
<img src="/medical-equipment.svg" alt="Equipment" />`}
              </pre>
            </div>
          </div>

          <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
            <p className="text-sm">
              <strong>📄 Full Documentation:</strong> See <code className="bg-background/50 px-2 py-1 rounded">VISUAL_ASSETS.md</code> for comprehensive brand guidelines
            </p>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground pt-12 border-t border-primary/10">
          <p>Sinai Hospital Brand Identity v1.0 | Professional Healthcare Visual Design</p>
        </div>
      </div>
    </div>
  );
};

export default BrandingShowcase;
