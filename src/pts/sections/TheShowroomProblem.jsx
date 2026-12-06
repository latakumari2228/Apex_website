// 4. THE SHOWROOM PROBLEM
export default function TheShowroomProblem({ v }) {
  return (
    <>
      <section id="showroom" className="band ink glow-b showroom">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">04</span>
            <span>— The showroom</span>
            <span className="rule" />
          </div>
          <div className="show-wrap">
            <div className="show-art">
              <div className="meter" aria-live="polite">
                <div className="meter-top">
                  <span className="mono" style={{ fontSize: '12px', letterSpacing: '.06em', color: '#8FB0FF' }}>
                    SAME ₹50 LAKH CAR · LOOKS WORTH
                  </span>
                  <span className="mono" style={{ fontSize: '11px', color: '#98A1B8' }}>
                    ILLUSTRATIVE
                  </span>
                </div>
                <div className="meter-top">
                  <span className="meter-v">{v.srWorth}</span>
                  <span className="verdict">{v.srVerdict}</span>
                </div>
                <div className="meter-bar">
                  <div className="meter-fill" style={{ width: `${v.srFill}%` }} />
                </div>
              </div>
              <svg
                viewBox="0 0 600 430"
                role="img"
                aria-label="Line drawing of a car showroom. Each upgrade you switch on changes it: spotlights replace the tube light, lounge chairs replace plastic ones, art replaces the 2017 calendar, the car gets detailed, the salesman gets off his phone and a customer walks in and buys."
              >
                <defs>
                  <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity=".22" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" />
                  </filter>
                </defs>
                <g
                  fill="none"
                  stroke="#fff"
                  strokeOpacity=".8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 40H580M60 40V330M540 40V330M20 330H580M60 330L20 425M540 330L580 425" />
                  <g className="srl" style={{ opacity: v.sr.tube }}>
                    <rect x="236" y="52" width="128" height="8" rx="4" fill="#fff" fillOpacity=".9" />
                    <path d="M254 66L210 150M346 66L390 150" strokeOpacity=".35" strokeDasharray="3 6" />
                  </g>
                  <g className="srl" style={{ opacity: v.sr.light }}>
                    <path d="M150 44L106 330H194Z" fill="url(#cone)" stroke="none" />
                    <circle cx="150" cy="44" r="5" fill="#fff" />
                    <path d="M300 44L226 330H374Z" fill="url(#cone)" stroke="none" />
                    <circle cx="300" cy="44" r="5" fill="#fff" />
                    <path d="M455 44L412 330H498Z" fill="url(#cone)" stroke="none" />
                    <circle cx="455" cy="44" r="5" fill="#fff" />
                  </g>
                  <g className="srl" style={{ opacity: v.sr.cal }}>
                    <rect x="86" y="104" width="56" height="64" />
                    <path d="M86 120H142M98 98V110M130 98V110" />
                    <text
                      x="114"
                      y="152"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="15"
                      fill="#fff"
                      stroke="none"
                    >
                      2017
                    </text>
                  </g>
                  <g className="srl" style={{ opacity: v.sr.art }}>
                    <rect x="72" y="92" width="84" height="92" />
                    <rect x="81" y="101" width="66" height="74" strokeOpacity=".5" />
                    <path d="M88 162c10-20 20-8 28-22s14 4 24-8" />
                    <circle cx="128" cy="118" r="7" />
                  </g>
                  <g className="srl" style={{ opacity: v.sr.chairOld }}>
                    <path d="M76 330V292H108V330M76 304H108M80 292V262Q92 256 104 262V292" />
                    <path d="M118 330V296H148V330M118 308H148M122 296V268Q133 262 144 268V296" strokeOpacity=".6" />
                  </g>
                  <g className="srl" style={{ opacity: v.sr.chair }}>
                    <path d="M70 330l5-22M146 330l-5-22M66 308h84M72 308c-4-28 2-46 14-50h44c12 4 16 22 12 50M78 292h60" />
                  </g>
                  <g transform="translate(-6 0)">
                    <g className="srl" style={{ opacity: v.sr.car }} stroke="#8FB0FF" strokeOpacity=".55">
                      <path d="M200 342H460M232 351H428M266 360H394" />
                    </g>
                    <g>
                      <path d="M176 322C178 302 198 294 230 290L274 264C296 252 362 250 394 264L432 286C458 290 476 298 480 314L480 322Z" />
                      <path d="M286 272L302 262H356L380 272Z" strokeOpacity=".6" />
                      <circle cx="236" cy="322" r="18" fill="#0B0D12" />
                      <circle cx="422" cy="322" r="18" fill="#0B0D12" />
                    </g>
                    <g className="srl" style={{ opacity: v.sr.car }}>
                      <circle cx="236" cy="322" r="18" stroke="#8FB0FF" strokeWidth="3" filter="url(#glow)" />
                      <circle cx="422" cy="322" r="18" stroke="#8FB0FF" strokeWidth="3" filter="url(#glow)" />
                      <circle cx="236" cy="322" r="18" stroke="#8FB0FF" strokeWidth="2" />
                      <circle cx="422" cy="322" r="18" stroke="#8FB0FF" strokeWidth="2" />
                    </g>
                    <g className="srl" style={{ opacity: v.sr.sold, transform: `translateY(${v.sr.soldY}px)` }}>
                      <path d="M336 254V232" strokeOpacity=".6" />
                      <rect x="304" y="206" width="64" height="26" rx="6" fill="#C6FF3D" stroke="none" />
                      <text
                        x="336"
                        y="224"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="12"
                        fontWeight="600"
                        fill="#0B0D12"
                        stroke="none"
                      >
                        SOLD
                      </text>
                    </g>
                  </g>
                  <g className="srl" style={{ opacity: v.sr.phone }}>
                    <circle cx="514" cy="250" r="11" />
                    <path d="M514 261V304M514 304L504 330M514 304L524 330M514 272L527 262L523 247M514 272L506 294" />
                    <rect x="519" y="238" width="7" height="13" rx="2" fill="#fff" fillOpacity=".9" />
                    <path d="M530 214h34v18h-22l-7 7v-7h-5z" strokeOpacity=".6" />
                    <path d="M539 223h1M546 223h1M553 223h1" strokeWidth="2.4" />
                  </g>
                  <g className="srl" style={{ opacity: v.sr.man }}>
                    <circle cx="508" cy="250" r="11" />
                    <path d="M508 261V304M508 304L498 330M508 304L518 330M508 272L480 282M508 272L500 296" />
                    <path d="M508 264l-3 9 3 5 3-5z" fill="#8FB0FF" stroke="#8FB0FF" />
                    <circle cx="474" cy="284" r="4" stroke="#C6FF3D" />
                    <path d="M470 287l-6 6" stroke="#C6FF3D" />
                  </g>
                  <g className="srl" style={{ opacity: v.sr.cust, transform: `translateX(${v.sr.custX}px)` }}>
                    <circle cx="170" cy="350" r="11" />
                    <path d="M170 361V394M170 394L160 418M170 394L180 418M170 370L156 386M170 370L186 380L194 372" />
                  </g>
                </g>
              </svg>
            </div>
            <div className="stack" style={{ gap: '24px' }}>
              <h2 className="h2 lit">
                {'Nobody buys a ₹50 lakh car in a showroom '}
                <span className="it">with plastic chairs.</span>
              </h2>
              <p className="lede">
                Picture it. A gorgeous ₹50 lakh German car. Parked under a tube light. Plastic chairs. A 2017 calendar
                on the wall. The salesman is on a phone call.
              </p>
              <p style={{ color: '#C9CEDB' }}>
                Would you buy it? Exactly. The car didn't get any worse. The showroom made it look cheap.
              </p>
              <p style={{ color: '#C9CEDB' }}>
                Your website is your showroom. You can send it the best customers money can buy, and we've bought a lot
                of them. But if the shop looks cheap, the product looks cheap. And cheap doesn't sell at full price.
              </p>
              <div
                className="stack"
                style={{
                  gap: '14px',
                  marginTop: '10px',
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(255,255,255,.1)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="mono" style={{ fontSize: '12px', letterSpacing: '.06em', color: '#8FB0FF' }}>
                    UPGRADE THE SHOWROOM. EACH ONE IS A PART OF YOUR WEBSITE.
                  </span>
                  <div className="sr-actions">
                    <button className="ghost" onClick={v.srAll} data-track="showroom">
                      Upgrade everything
                    </button>
                    <button className="ghost" onClick={v.srReset} data-track="showroom">
                      Reset
                    </button>
                  </div>
                </div>
                <div className="ups">
                  {v.srItems.map((u, uIdx) => (
                    <button key={uIdx} className={u.cls} aria-pressed={u.on} onClick={u.toggle} data-track="showroom">
                      <span className="box">
                        {u.on && (
                          <>
                            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                              <path
                                d="M2.5 6.2l2.3 2.3 4.7-5"
                                fill="none"
                                stroke="#0B0D12"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </>
                        )}
                      </span>
                      <span style={{ flex: '1', minWidth: '0' }}>
                        <span className="n">{u.n}</span>
                        <span className="w">{u.w}</span>
                      </span>
                      <span className="plus">+₹{u.v}L</span>
                    </button>
                  ))}
                </div>
              </div>
              <p
                style={{
                  fontSize: 'clamp(22px,2.2vw,28px)',
                  lineHeight: '1.35',
                  fontWeight: '600',
                  letterSpacing: '-.02em',
                  marginTop: '16px',
                }}
              >
                {'A great ad brings the customer in. '}
                <span className="hl pull">A great website makes them stay and pay.</span>
              </p>
              <p className="note">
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
                We know. We've paid for ₹78 crore worth of those customers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
