// tracker pill
export default function TrackerPill({ v }) {
  return (
    <>
      {v.showPill && (
        <>
          <div className="pill" role="status" aria-live="off">
            <div className="pl1">
              <span>This page looks like</span>
              <svg viewBox="0 0 60 18" width="60" height="18" aria-hidden="true">
                <path
                  d="M1 16 L10 14 L18 15 L26 11 L34 12 L42 7 L50 8 L59 2"
                  fill="none"
                  stroke="#C6FF3D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="pv">₹{v.looksFmt}</span>
            {v.cost && (
              <>
                <span className="cost">Costs: under ₹1L</span>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}
