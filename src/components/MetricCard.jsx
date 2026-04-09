export default function MetricCard({ label, value, sub, color }) {
  return (
    <div style={{
      background: '#f5f5f3',
      borderRadius: 10,
      padding: '1rem',
    }}>
      <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 600, color: color || '#1a1a18' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: '#aaa', marginTop: 3 }}>{sub}</div>}
    </div>
  )
}