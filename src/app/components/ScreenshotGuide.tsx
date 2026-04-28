// SCREENSHOT GUIDE FOR ASSIGNMENT SUBMISSION
// Instructions for documenting the low-fi prototype

export function ScreenshotGuide() {
  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: '#ffffaa',
      border: '3px solid #000',
      padding: '16px',
      maxWidth: '300px',
      boxShadow: '4px 4px 12px rgba(0,0,0,0.3)',
      zIndex: 999,
      fontFamily: "'Indie Flower', cursive",
      fontSize: '12px',
      transform: 'rotate(-2deg)'
    }}>
      <div style={{ 
        fontFamily: "'Permanent Marker', cursive", 
        fontSize: '16px', 
        marginBottom: '8px',
        textAlign: 'center'
      }}>
        📸 Screenshot Checklist
      </div>
      
      <div style={{ lineHeight: '1.6' }}>
        <strong>For your submission, capture:</strong><br/><br/>
        
        ✅ <strong>Documentation page</strong><br/>
        &nbsp;&nbsp;&nbsp;(explains tools + tasks)<br/><br/>
        
        ✅ <strong>Final Design - Monitor tab</strong><br/>
        &nbsp;&nbsp;&nbsp;(with packet selected)<br/><br/>
        
        ✅ <strong>Final Design - Analytics tab</strong><br/>
        &nbsp;&nbsp;&nbsp;(showing dashboard)<br/><br/>
        
        ✅ <strong>Each Alternative Design</strong><br/>
        &nbsp;&nbsp;&nbsp;(Alt #1, #2, #3)<br/><br/>
        
        ✅ <strong>Learnings page</strong><br/>
        &nbsp;&nbsp;&nbsp;(why alternatives rejected)<br/><br/>
        
        <div style={{ 
          marginTop: '12px', 
          paddingTop: '8px', 
          borderTop: '2px dashed #666',
          fontSize: '11px',
          color: '#666'
        }}>
          💡 Tip: Use browser's full-page screenshot or stitch multiple images into a collage
        </div>
      </div>
    </div>
  );
}
