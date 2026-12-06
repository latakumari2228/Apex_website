// 12. FAQ
export default function Faq({ v }) {
  return (
    <>
      <section className="band mist">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">12</span>
            <span>— Questions</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit">
            {'Questions founders ask. '}
            <span className="it">Usually right before booking.</span>
          </h2>
          <div className="faq-grid">
            <div style={{ position: 'sticky', top: '24px' }}>
              <label className="search" htmlFor="faq-q">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" fill="none" stroke="#5B6275" strokeWidth="2" />
                  <path d="M20 20l-4-4" stroke="#5B6275" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  id="faq-q"
                  type="search"
                  placeholder="Search questions"
                  value={v.query}
                  onChange={v.onQuery}
                  aria-label="Search questions"
                />
              </label>
              <div className="chips">
                {v.chips.map((c, cIdx) => (
                  <button key={cIdx} className="chip" onClick={c.pick}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="stack" style={{ gap: '12px' }}>
              {v.faqs.map((f, fIdx) => (
                <div key={fIdx} className={f.cls}>
                  <button aria-expanded={f.open} onClick={f.toggle}>
                    <span>{f.q}</span>
                    <span className="sign" aria-hidden="true">
                      {f.sign}
                    </span>
                  </button>
                  {f.open && (
                    <>
                      <div className="qa-body">
                        {f.hasA && (
                          <>
                            <p className="faq-a">
                              {f.parts.map((p, pIdx) => (
                                <span key={pIdx} className={p.cls}>
                                  {p.t}
                                </span>
                              ))}
                            </p>
                          </>
                        )}
                        {f.hasNote && (
                          <>
                            <p className="note" style={{ fontSize: '21px' }}>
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
                              {f.note}
                            </p>
                          </>
                        )}
                        {f.hasTodo && (
                          <>
                            <span className="todo">[{f.todo}]</span>
                          </>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
              {v.noFaq && (
                <>
                  <p className="muted">No question matches that. Ask it on the call.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
