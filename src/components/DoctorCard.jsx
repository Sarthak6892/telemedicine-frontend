const DoctorCard = ({ doctor }) => {
  const initials = doctor.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div
      style={{
        background: '#EAF3FF',
        border: '1.5px solid #C7DEFF',
        borderRadius: '18px',
        padding: '24px 22px',
        display: 'flex', alignItems: 'flex-start', gap: '16px',
        transition: 'all 0.2s', cursor: 'default',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = '#DCEBFF'; e.currentTarget.style.borderColor = '#A8C8FF'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = '#EAF3FF'; e.currentTarget.style.borderColor = '#C7DEFF'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{
        width: '52px', height: '52px', flexShrink: 0,
        borderRadius: '50%',
        background: '#D6E6FF', border: '2px solid #A8C8FF',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '15px', fontWeight: 700, color: '#1A3A6B',
      }}>
        {initials}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 600, fontSize: '16px', color: '#1A2E4A', margin: '0 0 4px 0' }}>
          {doctor.name}
        </p>
        <p style={{ fontSize: '13px', color: '#5A7ABF', margin: '0 0 14px 0', fontWeight: 500 }}>
          {doctor.specialization}
        </p>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: '#D6E6FF', color: '#2563EB',
          border: '1.5px solid #A8C8FF',
          borderRadius: '20px', padding: '5px 14px',
          fontSize: '13px', fontWeight: 600,
        }}>
          <svg width="13" height="13" fill="none" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="3" width="12" height="10" rx="2" />
            <path d="M4 1v3M10 1v3M1 7h12" strokeLinecap="round" />
          </svg>
          {doctor.availableSlots} slot{doctor.availableSlots !== 1 ? 's' : ''} available
        </span>
      </div>
    </div>
  );
};

export default DoctorCard;