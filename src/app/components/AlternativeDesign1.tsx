// ALTERNATIVE DESIGN #1: "Dashboard-First" Approach
// This design puts analytics and overview first, monitoring second
// Rejected because: Too complex for beginners, hides primary task

export function AlternativeDesign1() {
  return (
    <div className="min-h-screen wireframe-text" style={{ 
      background: '#f8f8f0',
      backgroundImage: `
        linear-gradient(rgba(200,200,200,0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(200,200,200,0.08) 1px, transparent 1px)
      `,
      backgroundSize: '20px 20px',
      padding: '20px'
    }}>
      {/* Rejected Design Label */}
      <div style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        background: '#ffaaaa',
        border: '3px solid #000',
        padding: '12px',
        transform: 'rotate(-5deg)',
        zIndex: 1000,
        boxShadow: '3px 3px 8px rgba(0,0,0,0.2)',
        fontFamily: "'Permanent Marker', cursive",
        fontSize: '14px'
      }}>
        ❌ REJECTED<br/>
        <span style={{ fontSize: '10px', fontFamily: "'Indie Flower', cursive" }}>
          Alt Design #1
        </span>
      </div>

      <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '20px' }}>
        Alternative #1: Dashboard-First Layout
      </h2>

      {/* Sidebar navigation */}
      <div className="flex gap-4">
        <div className="wireframe-box p-4" style={{ width: '200px' }}>
          <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '16px' }}>
            Navigation
          </div>
          <div className="space-y-2">
            <div className="wireframe-button p-2 w-full wireframe-button-active">📊 Dashboard</div>
            <div className="wireframe-button p-2 w-full">📦 Packets</div>
            <div className="wireframe-button p-2 w-full">⚠ Alerts</div>
            <div className="wireframe-button p-2 w-full">⚙ Settings</div>
          </div>
        </div>

        {/* Main content - stats heavy */}
        <div className="flex-1">
          {/* Big stats at top */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            <div className="wireframe-box p-4">
              <div className="text-xs" style={{ color: '#999' }}>Total Traffic</div>
              <div className="text-2xl" style={{ fontFamily: "'Permanent Marker', cursive" }}>1.2GB</div>
            </div>
            <div className="wireframe-box p-4">
              <div className="text-xs" style={{ color: '#999' }}>Packets/Sec</div>
              <div className="text-2xl" style={{ fontFamily: "'Permanent Marker', cursive" }}>350</div>
            </div>
            <div className="wireframe-box p-4">
              <div className="text-xs" style={{ color: '#999' }}>Threats</div>
              <div className="text-2xl" style={{ fontFamily: "'Permanent Marker', cursive", color: '#d00' }}>5</div>
            </div>
            <div className="wireframe-box p-4">
              <div className="text-xs" style={{ color: '#999' }}>Uptime</div>
              <div className="text-2xl" style={{ fontFamily: "'Permanent Marker', cursive" }}>24h</div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="wireframe-box p-4">
              <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '12px' }}>
                Traffic Trends
              </div>
              <div className="wireframe-placeholder h-32 flex items-center justify-center">
                <div style={{ color: '#999', fontFamily: "'Indie Flower', cursive" }}>
                  [ complex line graph ]
                </div>
              </div>
            </div>
            <div className="wireframe-box p-4">
              <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '12px' }}>
                Protocol Mix
              </div>
              <div className="wireframe-placeholder h-32 flex items-center justify-center">
                <div style={{ color: '#999', fontFamily: "'Indie Flower', cursive" }}>
                  [ donut chart ]
                </div>
              </div>
            </div>
          </div>

          {/* Small packet list at bottom */}
          <div className="wireframe-box p-3">
            <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '8px', fontSize: '14px' }}>
              Recent Packets (collapsed)
            </div>
            <div className="text-xs" style={{ color: '#999', fontFamily: "'Indie Flower', cursive" }}>
              [ Only shows 3 most recent packets... ]
            </div>
          </div>
        </div>
      </div>

      {/* Annotation explaining why rejected */}
      <div className="wireframe-box p-4 mt-6" style={{ background: '#ffffcc' }}>
        <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '8px' }}>
          Why Rejected:
        </div>
        <div style={{ fontSize: '12px', fontFamily: "'Indie Flower', cursive" }}>
          • Too complex - beginners need simple packet view first<br/>
          • Hides primary task (viewing packets) behind dashboard<br/>
          • Analytics-heavy layout overwhelming for new users<br/>
          • Sidebar navigation adds unnecessary complexity<br/>
          • Stats don't help identify specific threats quickly
        </div>
      </div>
    </div>
  );
}
