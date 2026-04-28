// FINAL DESIGN DOCUMENTATION
// This component explains the final low-fi prototype design choices

export function DesignDocumentation() {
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
          PacketLens - Low-Fidelity Prototype
        </h1>
        <p style={{ fontSize: '14px', color: '#666', fontFamily: "'Indie Flower', cursive" }}>
          A beginner-friendly network intrusion detection interface
        </p>
      </div>

      {/* Tools Used */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          🛠 Tools Used
        </h2>
        <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '14px', lineHeight: '1.8' }}>
          <strong>• Figma Make:</strong> Web-based prototyping using React + Tailwind CSS<br/>
          <strong>• Hand-drawn Styling:</strong> Custom CSS to simulate pen-and-paper wireframes<br/>
          <strong>• Google Fonts:</strong> "Permanent Marker" and "Indie Flower" for sketchy aesthetic<br/>
          <strong>• Static Mock Data:</strong> Hardcoded network packets for low-fi demonstration
        </div>
      </div>

      {/* Two Key Tasks */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          🎯 Two Key Tasks Supported
        </h2>
        
        {/* Task 1 */}
        <div className="wireframe-box p-4 mb-4" style={{ background: '#e8f4ff', border: '3px solid #0066cc' }}>
          <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '18px', marginBottom: '12px' }}>
            Task #1: Monitor Network Traffic & Identify Threats
          </h3>
          <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.7' }}>
            <strong>User Story:</strong> "As a beginner, I want to see what's happening on my network 
            and quickly spot suspicious activity without understanding complex protocols."<br/><br/>
            
            <strong>How the design supports this:</strong><br/>
            • <strong>Alert Panel:</strong> Shows security threats prominently at the top in red<br/>
            • <strong>Network Traffic Table:</strong> Clean tabular view with time, source, destination, protocol<br/>
            • <strong>Visual Threat Indicators:</strong> Color coding and badges for threat levels<br/>
            • <strong>One-Click Selection:</strong> Click any packet to see full details below<br/>
            • <strong>No Jargon:</strong> Uses simple labels like "Security Alerts" instead of "IDS Events"
          </div>
        </div>

        {/* Task 2 */}
        <div className="wireframe-box p-4" style={{ background: '#fff4e6', border: '3px solid #cc6600' }}>
          <h3 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '18px', marginBottom: '12px' }}>
            Task #2: Filter & Investigate Specific Network Activity
          </h3>
          <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '13px', lineHeight: '1.7' }}>
            <strong>User Story:</strong> "As a network admin, I want to filter packets by protocol or 
            threat level to investigate specific patterns."<br/><br/>
            
            <strong>How the design supports this:</strong><br/>
            • <strong>Filter Bar:</strong> Simple dropdowns for protocol (TCP/UDP/HTTP) and threat level<br/>
            • <strong>Search Box:</strong> Text search for IP addresses or protocols<br/>
            • <strong>Clear Filters Button:</strong> Easy reset to default view<br/>
            • <strong>Packet Details Panel:</strong> Shows layers (Ethernet, IP, Transport) + raw hex data<br/>
            • <strong>Analytics Tab:</strong> Switch to dashboard view for trends and patterns
          </div>
        </div>
      </div>

      {/* Design Justification */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          ✅ Design Justification
        </h2>
        <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '14px', lineHeight: '1.8' }}>
          <strong>Problem:</strong> Traditional tools like Wireshark are intimidating and complex for beginners.<br/><br/>
          
          <strong>Our Approach:</strong><br/>
          1. <strong>Simplified Layout:</strong> Two-tab structure (Monitor vs Analytics) reduces cognitive load<br/>
          2. <strong>Visual Hierarchy:</strong> Alerts at top, traffic in middle, details at bottom - natural reading flow<br/>
          3. <strong>Progressive Disclosure:</strong> Basic info visible, detailed packet data on-demand<br/>
          4. <strong>Familiar Patterns:</strong> Uses standard UI elements (tables, dropdowns, tabs)<br/>
          5. <strong>Low-Fi Aesthetic:</strong> Pen-and-paper style shows this is early stage, invites feedback<br/>
          6. <strong>Clear Labels:</strong> "Security Alerts" not "IDS Events", "Network Traffic" not "Capture Buffer"<br/>
          7. <strong>Static Data:</strong> 12 packets shown for clarity, not overwhelming real-time stream
        </div>
      </div>

      {/* Interface Components */}
      <div className="wireframe-box p-6 mb-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          📦 Interface Components
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="wireframe-box p-3" style={{ background: '#f9f9f9' }}>
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '14px', marginBottom: '8px' }}>
              1. Security Alerts Panel
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive", color: '#666' }}>
              Displays active threats with dismiss option. Shows count and severity.
            </div>
          </div>

          <div className="wireframe-box p-3" style={{ background: '#f9f9f9' }}>
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '14px', marginBottom: '8px' }}>
              2. Filter Bar
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive", color: '#666' }}>
              Search box + protocol/threat dropdowns. Clear filters button.
            </div>
          </div>

          <div className="wireframe-box p-3" style={{ background: '#f9f9f9' }}>
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '14px', marginBottom: '8px' }}>
              3. Network Traffic Table
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive", color: '#666' }}>
              Compact table showing time, source, dest, protocol. Click to select.
            </div>
          </div>

          <div className="wireframe-box p-3" style={{ background: '#f9f9f9' }}>
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '14px', marginBottom: '8px' }}>
              4. Packet Details Panel
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive", color: '#666' }}>
              Shows selected packet's layers and raw hex data.
            </div>
          </div>

          <div className="wireframe-box p-3" style={{ background: '#f9f9f9' }}>
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '14px', marginBottom: '8px' }}>
              5. Stats Dashboard (Tab 2)
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive", color: '#666' }}>
              Analytics view with charts and aggregate metrics.
            </div>
          </div>

          <div className="wireframe-box p-3" style={{ background: '#f9f9f9' }}>
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '14px', marginBottom: '8px' }}>
              6. Tab Navigation
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive", color: '#666' }}>
              Simple Monitor/Analytics toggle at top of interface.
            </div>
          </div>
        </div>
      </div>

      {/* Interactions Depicted */}
      <div className="wireframe-box p-6" style={{ background: 'white' }}>
        <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '16px' }}>
          🖱 Interactions Depicted
        </h2>
        <div style={{ fontFamily: "'Indie Flower', cursive", fontSize: '14px', lineHeight: '1.8' }}>
          • <strong>Clicking packets:</strong> Selects packet and shows details below (visual highlight)<br/>
          • <strong>Filtering:</strong> Dropdowns filter table in real-time<br/>
          • <strong>Searching:</strong> Text input searches across source/dest/protocol<br/>
          • <strong>Tab switching:</strong> Toggle between Monitor and Analytics views<br/>
          • <strong>Dismissing alerts:</strong> X button removes alert from panel<br/>
          • <strong>Annotation notes:</strong> Hand-drawn arrows and notes explain features
        </div>
      </div>
    </div>
  );
}
