// ALTERNATIVE DESIGN #3: "Card-Based Mobile-First" Interface
// This design uses a card/tile layout optimized for touch
// Rejected because: Too scattered, harder to compare packets side-by-side

export function AlternativeDesign3() {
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
        transform: 'rotate(-3deg)',
        zIndex: 1000,
        boxShadow: '3px 3px 8px rgba(0,0,0,0.2)',
        fontFamily: "'Permanent Marker', cursive",
        fontSize: '14px'
      }}>
        ❌ REJECTED<br/>
        <span style={{ fontSize: '10px', fontFamily: "'Indie Flower', cursive" }}>
          Alt Design #3
        </span>
      </div>

      <h2 style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '24px', marginBottom: '20px' }}>
        Alternative #3: Card-Based Mobile Layout
      </h2>

      {/* Top section - large touch-friendly buttons */}
      <div className="flex gap-3 mb-4">
        <button className="wireframe-button p-4 flex-1" style={{ 
          height: '80px',
          fontSize: '18px',
          fontFamily: "'Permanent Marker', cursive"
        }}>
          🟢 START<br/>
          <span style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive" }}>Capture</span>
        </button>
        <button className="wireframe-button p-4 flex-1" style={{ 
          height: '80px',
          fontSize: '18px',
          fontFamily: "'Permanent Marker', cursive"
        }}>
          🔍 FILTER<br/>
          <span style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive" }}>Packets</span>
        </button>
        <button className="wireframe-button p-4 flex-1" style={{ 
          height: '80px',
          fontSize: '18px',
          fontFamily: "'Permanent Marker', cursive"
        }}>
          ⚠ ALERTS<br/>
          <span style={{ fontSize: '11px', fontFamily: "'Indie Flower', cursive" }}>View (3)</span>
        </button>
      </div>

      {/* Card-based packet display */}
      <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '12px', fontSize: '18px' }}>
        Recent Packets
      </div>

      <div className="space-y-3">
        {/* Packet Card 1 */}
        <div className="wireframe-box p-4" style={{ 
          border: '3px solid #d00',
          background: '#fff5f5'
        }}>
          <div className="flex justify-between items-start mb-2">
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px' }}>
              Packet #1247
            </div>
            <div style={{ 
              background: '#ff0000',
              color: 'white',
              padding: '4px 8px',
              fontFamily: "'Permanent Marker', cursive",
              fontSize: '11px'
            }}>
              CRITICAL
            </div>
          </div>
          <div style={{ fontSize: '12px', marginBottom: '8px' }}>
            <strong>Time:</strong> 12:45:32
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs mb-2">
            <div>
              <div style={{ color: '#666' }}>Source:</div>
              <div style={{ fontFamily: "'Courier New', monospace" }}>192.168.1.100:5432</div>
            </div>
            <div>
              <div style={{ color: '#666' }}>Dest:</div>
              <div style={{ fontFamily: "'Courier New', monospace" }}>93.184.216.34:443</div>
            </div>
          </div>
          <div style={{ fontSize: '11px' }}>
            <strong>Protocol:</strong> TCP | <strong>Size:</strong> 1400b
          </div>
          <button className="wireframe-button mt-2 px-3 py-1 text-xs w-full">
            View Details →
          </button>
        </div>

        {/* Packet Card 2 */}
        <div className="wireframe-box p-4">
          <div className="flex justify-between items-start mb-2">
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px' }}>
              Packet #1248
            </div>
            <div style={{ 
              background: '#00aa00',
              color: 'white',
              padding: '4px 8px',
              fontFamily: "'Permanent Marker', cursive",
              fontSize: '11px'
            }}>
              SAFE
            </div>
          </div>
          <div style={{ fontSize: '12px', marginBottom: '8px' }}>
            <strong>Time:</strong> 12:45:33
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs mb-2">
            <div>
              <div style={{ color: '#666' }}>Source:</div>
              <div style={{ fontFamily: "'Courier New', monospace" }}>10.0.0.50:1234</div>
            </div>
            <div>
              <div style={{ color: '#666' }}>Dest:</div>
              <div style={{ fontFamily: "'Courier New', monospace" }}>8.8.8.8:53</div>
            </div>
          </div>
          <div style={{ fontSize: '11px' }}>
            <strong>Protocol:</strong> DNS | <strong>Size:</strong> 128b
          </div>
          <button className="wireframe-button mt-2 px-3 py-1 text-xs w-full">
            View Details →
          </button>
        </div>

        {/* Packet Card 3 */}
        <div className="wireframe-box p-4">
          <div className="flex justify-between items-start mb-2">
            <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px' }}>
              Packet #1249
            </div>
            <div style={{ 
              background: '#00aa00',
              color: 'white',
              padding: '4px 8px',
              fontFamily: "'Permanent Marker', cursive",
              fontSize: '11px'
            }}>
              SAFE
            </div>
          </div>
          <div style={{ fontSize: '12px', marginBottom: '8px' }}>
            <strong>Time:</strong> 12:45:34
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs mb-2">
            <div>
              <div style={{ color: '#666' }}>Source:</div>
              <div style={{ fontFamily: "'Courier New', monospace" }}>192.168.1.45:8080</div>
            </div>
            <div>
              <div style={{ color: '#666' }}>Dest:</div>
              <div style={{ fontFamily: "'Courier New', monospace" }}>151.101.1.140:443</div>
            </div>
          </div>
          <div style={{ fontSize: '11px' }}>
            <strong>Protocol:</strong> HTTPS | <strong>Size:</strong> 512b
          </div>
          <button className="wireframe-button mt-2 px-3 py-1 text-xs w-full">
            View Details →
          </button>
        </div>
      </div>

      {/* Annotation explaining why rejected */}
      <div className="wireframe-box p-4 mt-6" style={{ background: '#ffffcc' }}>
        <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '8px' }}>
          Why Rejected:
        </div>
        <div style={{ fontSize: '12px', fontFamily: "'Indie Flower', cursive" }}>
          • Each packet takes too much space - can only see 2-3 at once<br/>
          • Hard to compare multiple packets side-by-side<br/>
          • Vertical scrolling becomes tedious with hundreds of packets<br/>
          • Mobile-first doesn't match desktop network monitoring use case<br/>
          • Touch-optimized buttons waste space on desktop<br/>
          • Loses the "table scan" ability that experts expect
        </div>
      </div>
    </div>
  );
}
