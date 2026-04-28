// DESIGN LEARNINGS & REFLECTION
// Explains what was learned through creating low-fi prototypes

export function DesignLearnings() {
  return (
    <div className="min-h-screen wireframe-text" style={{ 
      background: '#f8f8f0',
      backgroundImage: `
        linear-gradient(rgba(200,200,200,0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(200,200,200,0.08) 1px, transparent 1px)
      `,
      backgroundSize: '20px 20px',
      padding: '40px'
    }}>
      {/* Header */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h1 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '32px', marginBottom: '8px' }}>
          What We Learned Through Low-Fi Prototyping
        </h1>
        <p style={{ fontSize: '14px', color: '#666', fontFamily: "'Indie Flower', cursive" }}>
          Insights from exploring alternative designs
        </p>
      </div>

      {/* Key Learnings */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          💡 Key Learnings
        </h2>
        
        <div className="space-y-4">
          {/* Learning 1 */}
          <div className="wireframe-box p-4" style={{ background: '#f0f9ff', borderLeft: '6px solid #0066cc' }}>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px', marginBottom: '8px' }}>
              1. Beginners Need Task-First, Not Data-First Design
            </h3>
            <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6', color: '#333' }}>
              Initially we thought showing analytics/dashboard first would be welcoming (Alternative #1).
              But through sketching, we realized beginners don't understand aggregate metrics yet.
              They need to see <strong>individual packets first</strong> to build mental models.
              The final design puts monitoring front-and-center, analytics secondary.
            </div>
          </div>

          {/* Learning 2 */}
          <div className="wireframe-box p-4" style={{ background: '#f0fff0', borderLeft: '6px solid #00aa00' }}>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px', marginBottom: '8px' }}>
              2. Can't Just Copy Existing Tools (Even Terminal Ones)
            </h3>
            <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6', color: '#333' }}>
              Alternative #2 (terminal interface) seemed authentic since Wireshark has a CLI.
              But sketching it out revealed how <strong>hostile it looks to beginners</strong>.
              Command-line interfaces signal "expert-only" and defeat our accessibility goal.
              We learned to break from tradition and embrace modern UI patterns.
            </div>
          </div>

          {/* Learning 3 */}
          <div className="wireframe-box p-4" style={{ background: '#fff9f0', borderLeft: '6px solid #cc6600' }}>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px', marginBottom: '8px' }}>
              3. Density Matters for Network Monitoring
            </h3>
            <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6', color: '#333' }}>
              Alternative #3 (card-based mobile layout) looked friendly and modern.
              But placing it side-by-side with the table view revealed a critical flaw:
              <strong>you can only see 2-3 packets at once</strong> vs 10+ in a table.
              Network monitoring requires scanning many packets quickly to spot patterns.
              We learned that "mobile-first" isn't always right - match UI to task context.
            </div>
          </div>

          {/* Learning 4 */}
          <div className="wireframe-box p-4" style={{ background: '#fff0f0', borderLeft: '6px solid #cc0000' }}>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px', marginBottom: '8px' }}>
              4. Low-Fi Reveals What's Actually Important
            </h3>
            <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6', color: '#333' }}>
              By stripping away visual polish, we focused on <strong>information hierarchy</strong>.
              Questions like "what should be biggest?" and "what goes where?" became obvious.
              <strong>Alerts must be at top</strong> (life-or-death), traffic in middle (scanning),
              details at bottom (deep dive). This wouldn't have been clear in a polished mockup.
            </div>
          </div>

          {/* Learning 5 */}
          <div className="wireframe-box p-4" style={{ background: '#f9f0ff', borderLeft: '6px solid #9900cc' }}>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px', marginBottom: '8px' }}>
              5. Simplicity is Harder Than Complexity
            </h3>
            <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6', color: '#333' }}>
              Our first instinct was to include everything: graphs, stats, filters, search, export, settings.
              Low-fi prototyping forced us to <strong>justify every element</strong>.
              "Does this help complete the core tasks?" became our filter.
              We cut sidebar navigation, removed unnecessary buttons, hid advanced features.
              The final design is deceptively simple - that took multiple iterations.
            </div>
          </div>
        </div>
      </div>

      {/* Why Alternatives Didn't Make Final Cut */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          ❌ Why Alternatives Were Rejected
        </h2>

        <div className="space-y-6">
          {/* Alt 1 */}
          <div>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '18px', marginBottom: '8px' }}>
              Alternative #1: Dashboard-First Layout
            </h3>
            <div className="wireframe-box p-3" style={{ background: '#ffeeee' }}>
              <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6' }}>
                <strong>Limitations:</strong><br/>
                • Sidebar navigation adds unnecessary complexity for 2 main views<br/>
                • Dashboard-first hides the primary task (monitoring packets)<br/>
                • Stats like "1.2GB total traffic" mean nothing to beginners<br/>
                • Packet list buried at bottom as afterthought<br/>
                • Multiple charts overwhelm before user understands basics<br/><br/>
                <strong>Key insight:</strong> Experts love dashboards because they already understand the data.
                Beginners need to see raw data first to build that understanding.
              </div>
            </div>
          </div>

          {/* Alt 2 */}
          <div>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '18px', marginBottom: '8px' }}>
              Alternative #2: Terminal/Command-Line Interface
            </h3>
            <div className="wireframe-box p-3" style={{ background: '#ffeeee' }}>
              <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6' }}>
                <strong>Limitations:</strong><br/>
                • Green-on-black terminal aesthetic is intimidating<br/>
                • Requires learning command syntax (defeats "beginner-friendly" goal)<br/>
                • Text-only lacks visual hierarchy and scanability<br/>
                • No mouse interaction - can't click to explore<br/>
                • Would just recreate existing CLI tools like tcpdump<br/><br/>
                <strong>Key insight:</strong> While terminal UIs are powerful for experts,
                they signal "not for you" to beginners. Modern GUIs exist for a reason.
              </div>
            </div>
          </div>

          {/* Alt 3 */}
          <div>
            <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '18px', marginBottom: '8px' }}>
              Alternative #3: Card-Based Mobile-First Layout
            </h3>
            <div className="wireframe-box p-3" style={{ background: '#ffeeee' }}>
              <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.6' }}>
                <strong>Limitations:</strong><br/>
                • Each packet card is ~150px tall - only 2-3 visible at once<br/>
                • Excessive scrolling to scan through packets<br/>
                • Can't easily compare multiple packets side-by-side<br/>
                • Touch-optimized buttons waste space on desktop<br/>
                • Loses the "table scan" pattern network admins expect<br/><br/>
                <strong>Key insight:</strong> Network monitoring happens primarily on desktop monitors
                in IT departments. Mobile-first isn't appropriate for every use case.
                Information density matters when comparing many data points.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Direction */}
      <div className="wireframe-box p-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          🎯 How This Shaped Project Direction
        </h2>
        <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '14px', lineHeight: '1.8' }}>
          <strong>Core Principles We Established:</strong><br/><br/>
          
          1. <strong>Show, Don't Aggregate:</strong> Display individual packets before showing statistics<br/>
          2. <strong>Flat Navigation:</strong> Simple tabs instead of complex navigation trees<br/>
          3. <strong>Progressive Disclosure:</strong> Basic info visible, details on-demand<br/>
          4. <strong>Desktop-Optimized:</strong> Dense tables for scanning, not mobile cards<br/>
          5. <strong>Plain Language:</strong> "Alerts" not "IDS Events", "Network Traffic" not "Capture Buffer"<br/>
          6. <strong>Visual Hierarchy:</strong> Size and position signal importance (Alerts &gt; Traffic &gt; Details)<br/>
          7. <strong>Familiar Patterns:</strong> Use standard UI controls, not custom/clever widgets<br/><br/>

          <strong>Next Steps After Low-Fi:</strong><br/>
          • User testing with network security students (our target beginners)<br/>
          • Validate that tabular layout is scannable vs card-based<br/>
          • Test whether two-tab structure is discoverable<br/>
          • Refine filter options based on what people actually search for<br/>
          • Build medium-fidelity prototype with real interaction states
        </div>
      </div>
    </div>
  );
}