const PapuaDivider = ({ dark = false }) => {
  const stroke = dark ? 'rgba(214, 171, 56, 0.34)' : 'rgba(78, 49, 23, 0.2)'
  const accent = dark ? '#D6AB38' : '#9A3B1E'
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.85rem',
        width: '100%',
        padding: '0.35rem 0',
      }}
    >
      <span className="papua-rule-line" style={{ flex: 1, height: '1px', backgroundColor: stroke }} />
      <svg width="72" height="16" viewBox="0 0 72 16" fill="none">
        <polygon points="8,8 14,2 20,8 14,14" stroke={accent} strokeWidth="1.25" fill="none" />
        <polygon points="30,8 36,1 42,8 36,15" stroke={accent} strokeWidth="1.45" fill={accent} fillOpacity="0.16" />
        <circle cx="36" cy="8" r="2" fill={accent} />
        <polygon points="52,8 58,2 64,8 58,14" stroke={accent} strokeWidth="1.25" fill="none" />
      </svg>
      <span className="papua-rule-line" style={{ flex: 1, height: '1px', backgroundColor: stroke }} />
    </div>
  )
}

export default PapuaDivider
