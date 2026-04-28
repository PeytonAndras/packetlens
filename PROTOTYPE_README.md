# PacketLens - Low-Fidelity Prototype Documentation

## Overview
This is a low-fidelity prototype for **PacketLens**, a beginner-friendly network intrusion detection system designed to make network monitoring accessible to users without deep technical expertise.

## Assignment Context
This prototype was created for the Low-Fidelity Prototype assignment (50 points), which requires:
- **[30 points]** Development of a low-fi prototype for 2 chosen tasks
- **[20 points]** Alternative design ideas that were rejected, with explanations

## Navigation
Use the top menu to navigate between:

### 1. 📋 Documentation
- Tools used to create the prototype
- Two key tasks supported by the design
- Interface components and interactions
- Justification for design decisions

### 2. ✅ Final Design
The chosen low-fi prototype with two main views:
- **Monitor Tab**: Real-time packet monitoring with alerts, filters, and packet details
- **Analytics Tab**: Dashboard with statistics and visualizations

### 3. 💡 Learnings
Insights gained through the low-fi prototyping process, including:
- What we learned about task-first vs data-first design
- Why simplicity is harder than complexity
- How low-fi reveals information hierarchy

### 4-6. ❌ Alternative Designs (Rejected)
Three alternative approaches that didn't make the final cut:
- **Alt #1**: Dashboard-First Layout (too complex for beginners)
- **Alt #2**: Terminal/CLI Interface (intimidating, defeats "friendly" goal)
- **Alt #3**: Card-Based Mobile Layout (poor information density)

## Two Key Tasks

### Task #1: Monitor Network Traffic & Identify Threats
**User Story**: "As a beginner, I want to see what's happening on my network and quickly spot suspicious activity."

**Design Elements**:
- Security Alerts panel (prominent red section at top)
- Network Traffic table (scannable list of packets)
- Visual threat indicators (color coding, badges)
- One-click packet selection for details
- Plain language instead of jargon

### Task #2: Filter & Investigate Specific Network Activity
**User Story**: "As a network admin, I want to filter packets by protocol or threat level to investigate patterns."

**Design Elements**:
- Filter Bar with protocol and threat dropdowns
- Search box for IP addresses
- Clear Filters button for easy reset
- Packet Details panel (layers + raw hex data)
- Analytics tab for trends and patterns

## Tools Used
- **Figma Make**: Web-based React + Tailwind prototyping
- **Custom CSS**: Hand-drawn pen-and-paper aesthetic
- **Google Fonts**: "Permanent Marker" (headings) and "Indie Flower" (body text)
- **Static Mock Data**: 12 hardcoded packets for demonstration

## Design Principles
1. **Show, Don't Aggregate**: Display individual packets before statistics
2. **Flat Navigation**: Simple tabs instead of complex menus
3. **Progressive Disclosure**: Basic info visible, details on-demand
4. **Desktop-Optimized**: Dense tables for scanning
5. **Plain Language**: "Alerts" not "IDS Events"
6. **Visual Hierarchy**: Size/position signals importance
7. **Familiar Patterns**: Standard UI controls, not custom widgets

## Why Alternatives Were Rejected

### Alternative #1: Dashboard-First
**Limitations**:
- Hides primary task (viewing packets) behind dashboard
- Stats mean nothing to beginners without context
- Sidebar navigation adds unnecessary complexity
- Multiple charts overwhelming before understanding basics

**Key Insight**: Experts love dashboards, but beginners need raw data first.

### Alternative #2: Terminal/CLI
**Limitations**:
- Green-on-black terminal aesthetic intimidating
- Requires learning command syntax
- Text-only lacks visual hierarchy
- No mouse interaction
- Would just recreate existing CLI tools

**Key Insight**: Terminal UIs signal "not for you" to beginners.

### Alternative #3: Card-Based Mobile
**Limitations**:
- Each packet ~150px tall (only 2-3 visible)
- Excessive scrolling required
- Can't compare packets side-by-side
- Touch buttons waste desktop space
- Loses table scan pattern

**Key Insight**: Network monitoring is desktop-focused; density matters.

## Screenshots for Submission

To document this prototype for your assignment, capture screenshots of:

1. **Documentation page** - Shows tools, tasks, and justification
2. **Final Design - Monitor tab** - With a packet selected to show details
3. **Final Design - Analytics tab** - Showing the dashboard view
4. **Alternative Design #1** - Dashboard-first layout with rejection note
5. **Alternative Design #2** - Terminal interface with rejection note
6. **Alternative Design #3** - Card-based layout with rejection note
7. **Learnings page** - Explains what was learned through prototyping

## How to Take Screenshots

### Option 1: Browser Full-Page Screenshot
- Chrome/Edge: Open DevTools (F12) → Menu (⋮) → Run command → "Capture full size screenshot"
- Firefox: Menu → More Tools → Take a Screenshot → Save full page

### Option 2: Create a Collage
- Take multiple screenshots of each section
- Use image editing software (Photoshop, Figma, PowerPoint) to combine into a single collage
- Add labels/arrows to highlight key features

### Option 3: Recording Tool
- Use screen recording software to capture interactions
- Extract key frames as images

## What Makes This Low-Fidelity?

- **Hand-drawn aesthetic**: Sketchy fonts and borders simulate pen-on-paper
- **Placeholder elements**: Dashed boxes for charts, simplified icons
- **Static data**: No real network capture, just 12 mock packets
- **Basic interactions**: Simple clicks and dropdowns, no complex animations
- **Annotations**: Hand-drawn arrows and notes explain features
- **Minimal polish**: Focus on layout and information hierarchy, not visual beauty

## Next Steps (Post Low-Fi)

After this low-fidelity phase, the next steps would be:

1. **User Testing**: Test with network security students (target beginners)
2. **Validate Assumptions**: Is the tabular layout scannable? Are tabs discoverable?
3. **Refine Filters**: Based on what users actually search for
4. **Medium-Fidelity**: Add real interaction states, hover effects, error states
5. **High-Fidelity**: Polish visual design, finalize color scheme, add real data integration

## Questions Addressed

### What tools did you use?
Figma Make (React + Tailwind), custom CSS for hand-drawn styling, Google Fonts for sketchy aesthetic, static mock data.

### What interfaces/interactions/tasks are supported?
- Monitor network traffic in real-time
- Filter packets by protocol/threat level
- Select and inspect individual packets
- View analytics dashboard
- Dismiss security alerts

### How does this address the problem?
Traditional tools like Wireshark are intimidating. Our approach:
- Simplified two-tab layout reduces cognitive load
- Visual hierarchy (alerts → traffic → details) matches natural reading
- Progressive disclosure shows basics first, details on-demand
- Plain language instead of technical jargon
- Low-fi aesthetic invites feedback and iteration

### What did you learn?
- Beginners need task-first design, not data-first dashboards
- Can't just copy existing terminal tools
- Information density matters for network monitoring
- Low-fi reveals what's actually important
- Simplicity is harder than complexity

---

## License
This is a student project for educational purposes.
