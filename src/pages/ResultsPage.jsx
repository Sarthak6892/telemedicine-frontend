import SeverityBadge from '../components/SeverityBadge';
import DoctorCard    from '../components/DoctorCard';

const C = {
  cardBg:     '#EAF3FF',
  cardBorder: '#C7DEFF',
  accent:     '#2563EB',
  accentDark: '#1A3A6B',
  text:       '#1A2E4A',
  textSub:    '#2A5298',
  textMuted:  '#5A7ABF',
  label:      '#4A6FA5',
};

const card = {
  background: C.cardBg,
  border: `1.5px solid ${C.cardBorder}`,
  borderRadius: '20px',
  padding: '28px 28px',
};

const label = {
  fontSize: '11px', fontWeight: 700,
  color: C.label, textTransform: 'uppercase',
  letterSpacing: '0.08em', display: 'block',
  marginBottom: '12px',
};

const ResultsPage = ({ result, symptoms, onRetry }) => {
  if (!result) {
    return (
      <div style={{ ...card, color: C.textSub, fontSize: '15px' }}>
        No results yet. Go to the Analyze page and submit your symptoms first.
      </div>
    );
  }

  const message                  = result.message;
  const severity                 = result.severity;
  const recommendedSpecialization = result.recommendedSpecialization
                                 || result.recommendSpecialization
                                 || result.specialization
                                 || '';
  const recommendedDoctors       = result.recommendedDoctors
                                 || result.recommenddoctors
                                 || result.doctors
                                 || [];
  const conditionMatch = message && message.match(/Possible condition:\s*(.+?)\./);
  const adviceMatch    = message && message.match(/Advice:\s*(.+)/);
  const condition      = conditionMatch ? conditionMatch[1].trim() : message;
  const advice         = adviceMatch    ? adviceMatch[1].replace(/\.$/, '').trim() : 'Please consult a doctor.';

  return (
    <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
      <style>{`
        .retry-btn:hover { background: #DCEBFF !important; border-color: #A8C8FF !important; }
        .doctor-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
      `}</style>

      {/* Page header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h2 style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: '36px', color: C.accentDark, margin: '0 0 6px 0' }}>
            Analysis results
          </h2>
          <p style={{ color: C.textMuted, fontSize: '14px', margin: 0 }}>
            Based on: <strong style={{ color: C.accent, fontWeight: 500 }}>"{symptoms}"</strong>
          </p>
        </div>
        <button
          className="retry-btn"
          onClick={onRetry}
          style={{
            background: C.cardBg, color: C.textSub,
            border: `1.5px solid ${C.cardBorder}`, borderRadius: '12px',
            padding: '11px 20px', fontSize: '14px', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'inherit',
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            transition: 'all 0.15s',
          }}
        >
          <svg width="15" height="15" fill="none" viewBox="0 0 14 14">
            <path d="M2 7a5 5 0 109.5-2M11 2v3H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          New analysis
        </button>
      </div>

      {/* Row 1 — Condition + Severity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={card}>
          <span style={label}>Possible condition</span>
          <p style={{ fontSize: '18px', fontWeight: 600, color: C.text, lineHeight: 1.4, margin: 0 }}>{condition}</p>
        </div>
        <div style={card}>
          <span style={label}>Severity level</span>
          <SeverityBadge severity={severity} />
        </div>
      </div>

      {/* Row 2 — Advice + Specialist side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div style={card}>
          <span style={label}>AI advice</span>
          <p style={{ fontSize: '15px', color: C.text, lineHeight: 1.75, margin: 0 }}>{advice}</p>
        </div>

        <div style={card}>
          <span style={label}>Recommended specialist</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '4px' }}>
            <div style={{
              width: '52px', height: '52px', flexShrink: 0,
              background: '#D6E6FF', border: `1.5px solid ${C.cardBorder}`,
              borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="22" height="22" fill="none" viewBox="0 0 20 20">
                <path d="M10 10a4 4 0 100-8 4 4 0 000 8z" stroke="#2563EB" strokeWidth="1.5" />
                <path d="M3 18c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '17px', color: C.text, margin: '0 0 4px 0' }}>
                {recommendedSpecialization || 'General Physician'}
              </p>
              <p style={{ fontSize: '13px', color: C.textMuted, margin: 0 }}>Best match for your condition</p>
            </div>
          </div>
        </div>
      </div>

      {/* Doctors */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
          <h3 style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: '22px', color: C.accentDark, margin: 0 }}>
            Available doctors
          </h3>
          {recommendedDoctors && recommendedDoctors.length > 0 && (
            <span style={{
              background: '#D6E6FF', color: C.accent,
              border: `1.5px solid ${C.cardBorder}`,
              borderRadius: '20px', padding: '3px 12px',
              fontSize: '13px', fontWeight: 600,
            }}>
              {recommendedDoctors.length} found
            </span>
          )}
        </div>

        {recommendedDoctors && recommendedDoctors.length > 0 ? (
          <div className="doctor-grid">
            {recommendedDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div style={{
            ...card, display: 'flex', alignItems: 'flex-start',
            gap: '14px', color: C.textSub,
          }}>
            <svg width="20" height="20" fill="none" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: '2px' }}>
              <circle cx="8" cy="8" r="7" stroke="#2563EB" strokeWidth="1.3" />
              <path d="M8 7v4M8 5v.5" stroke="#2563EB" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6 }}>
              No doctors found for <strong>{recommendedSpecialization}</strong>.
              Please add doctors via the API or consult a general physician.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;