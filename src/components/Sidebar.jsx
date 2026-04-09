import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Kanban, List, FileText, Search, Briefcase } from 'lucide-react'

export default function Sidebar() {
  const linkStyle = function(isActive) {
    return {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 1rem',
      fontSize: 13,
      color: isActive ? '#185FA5' : '#555',
      background: isActive ? '#e6f1fb' : 'transparent',
      fontWeight: isActive ? 500 : 400,
      textDecoration: 'none',
    }
  }

  return (
    <aside style={{
      width: 220,
      flexShrink: 0,
      background: '#fff',
      borderRight: '1px solid #eee',
      display: 'flex',
      flexDirection: 'column',
      padding: '1rem 0',
      height: '100vh',
    }}>
      <div style={{
        padding: '0 1rem 1rem',
        borderBottom: '1px solid #eee',
        marginBottom: '0.75rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Briefcase size={18} color="#185FA5" />
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#185FA5' }}>JobTrack AI</div>
            <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>Your smart job hub</div>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 10, fontWeight: 600, color: '#aaa', padding: '8px 1rem 4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        Overview
      </div>

      <NavLink to="/" end style={function(p) { return linkStyle(p.isActive) }}>
        <LayoutDashboard size={15} /> Dashboard
      </NavLink>

      <NavLink to="/pipeline" style={function(p) { return linkStyle(p.isActive) }}>
        <Kanban size={15} /> Pipeline
      </NavLink>

      <NavLink to="/all" style={function(p) { return linkStyle(p.isActive) }}>
        <List size={15} /> All applications
      </NavLink>

      <div style={{ fontSize: 10, fontWeight: 600, color: '#aaa', padding: '8px 1rem 4px', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 12 }}>
        AI Tools
      </div>

      <NavLink to="/resume" style={function(p) { return linkStyle(p.isActive) }}>
        <FileText size={15} /> Resume analyzer
      </NavLink>

      <NavLink to="/jd" style={function(p) { return linkStyle(p.isActive) }}>
        <Search size={15} /> JD analyzer
      </NavLink>
    </aside>
  )
}