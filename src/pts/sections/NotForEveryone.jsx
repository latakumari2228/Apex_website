// 13. NOT FOR EVERYONE
export default function NotForEveryone({ v }) {
  return (
    <>
      <section className="band white">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">13</span>
            <span>— Not for everyone</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit">
            {"We're not for everyone. "}
            <span className="it">Humbly. But firmly.</span>
          </h2>
          <div className="card" style={{ marginTop: '48px', borderRadius: '24px' }}>
            <div className="nfe-row">
              <span className="t">
                <span className="strike">You want the cheapest website on the internet.</span>
              </span>
              <span className="note">
                <svg viewBox="0 0 36 28" aria-hidden="true">
                  <path
                    d="M3 6c7-4 15-1 13 6-1.5 5-8 4-6-1 2.5-6 13-5 22 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27.5 15.5l4.5 4-5.8 1.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                There's a guy on Fiverr.
              </span>
            </div>
            <div className="nfe-row">
              <span className="t">
                <span className="strike">You want an exact copy of a competitor's site.</span>
              </span>
              <span className="note">
                <svg viewBox="0 0 36 28" aria-hidden="true">
                  <path
                    d="M3 6c7-4 15-1 13 6-1.5 5-8 4-6-1 2.5-6 13-5 22 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27.5 15.5l4.5 4-5.8 1.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                We make originals.
              </span>
            </div>
            <div className="nfe-row">
              <span className="t">
                <span className="strike">You need it live by tomorrow.</span>
              </span>
            </div>
            <div className="nfe-row">
              <span className="t">
                <span className="strike">You don't care whether it sells, only that it exists.</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
