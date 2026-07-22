import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import FractionRotator from '../shared/FractionRotator';
import { FRACTION_PARTS, DATASETS } from '../../data/fractionData';

const DATASET_KEYS = Object.keys(DATASETS); // pizza, chocolate, ribbon, juice
const PART_KEYS = Object.keys(FRACTION_PARTS); // numerator, denominator, wholeNumber, remainder

export default function SimulatePhase({ onNext, playSound, speak }) {
  const [station, setStation] = useState(0); // 0=Spinner,1=Reader,2=Match,3=Sandbox
  const [completedStations, setCompletedStations] = useState([false, false, false, false]);

  useEffect(() => {
    if (station === 0) {
      speak("Welcome to the Fraction Anatomy Spinner! Drag to rotate, choose a dataset, and toggle highlights to explore each part of the improper fraction.");
    } else if (station === 1) {
      speak("In the Fraction Value Reader, let's read the numbers. Tap the segments to explore, then use the number pad to fill in the grid.");
    } else if (station === 2) {
      speak("Let's match the descriptions on the left with the correct fraction part names on the right.");
    } else if (station === 3) {
      speak("Welcome to the Conversion Sandbox. Tell me which features each fraction has, then click watch it to see why!");
    }
  }, [station, speak]);

  const markStationCompleted = (idx) => {
    setCompletedStations(prev => {
      const updated = [...prev];
      updated[idx] = true;
      return updated;
    });
  };

  // -------------------------------------------------------------
  // STATION A: Fraction Anatomy Spinner
  // -------------------------------------------------------------
  const [activeDataset, setActiveDataset] = useState('pizza');
  const [highlightMode, setHighlightMode] = useState(null); // 'numerator' | 'denominator' | 'wholeNumber' | 'remainder'
  const [explorerTracks, setExplorerTracks] = useState({
    pizza: new Set(), chocolate: new Set(), ribbon: new Set(), juice: new Set()
  });

  const handleHighlightToggle = (mode) => {
    setHighlightMode(prev => (prev === mode ? null : mode));
    playSound('explore');

    const nextTracks = {
      ...explorerTracks,
      [activeDataset]: new Set([...explorerTracks[activeDataset], mode])
    };
    setExplorerTracks(nextTracks);

    const allExplored = Object.keys(nextTracks).every(k =>
      PART_KEYS.every(p => nextTracks[k].has(p))
    );
    if (allExplored) markStationCompleted(0);
  };

  const dsA = DATASETS[activeDataset];

  // -------------------------------------------------------------
  // STATION B: Fraction Value Reader
  // -------------------------------------------------------------
  const [readerDataset, setReaderDataset] = useState('pizza');
  const [tallyList, setTallyList] = useState([]);
  const [tallyAnswers, setTallyAnswers] = useState({
    pizza: { numerator: '', denominator: '', wholeNumber: '', remainder: '' },
    chocolate: { numerator: '', denominator: '', wholeNumber: '', remainder: '' },
    ribbon: { numerator: '', denominator: '', wholeNumber: '', remainder: '' },
    juice: { numerator: '', denominator: '', wholeNumber: '', remainder: '' }
  });
  const [activeCell, setActiveCell] = useState({ ds: 'pizza', prop: 'numerator' });

  const handleSegmentClick = (g, s) => {
    const key = `${g}-${s}`;
    setTallyList(prev => {
      if (prev.includes(key)) return prev;
      playSound('explore');
      return [...prev, key];
    });
  };

  const correctValue = (dsId, prop) => {
    const ds = DATASETS[dsId];
    if (prop === 'numerator') return ds.numerator;
    if (prop === 'denominator') return ds.denominator;
    if (prop === 'wholeNumber') return ds.wholeNumber;
    return ds.remainderNum;
  };

  const handleNumPadInput = (num) => {
    const currentVal = tallyAnswers[activeCell.ds][activeCell.prop].toString();
    let nextVal = tallyAnswers[activeCell.ds][activeCell.prop];

    if (num === 'C') {
      nextVal = '';
    } else if (num === '✓') {
      const correctVal = correctValue(activeCell.ds, activeCell.prop);
      const enteredVal = parseInt(currentVal, 10);
      if (enteredVal === correctVal) playSound('correct');
      else playSound('wrong');
      return;
    } else {
      const nextValStr = currentVal + num;
      if (parseInt(nextValStr, 10) <= 99) {
        nextVal = parseInt(nextValStr, 10);
      }
    }

    const nextAns = {
      ...tallyAnswers,
      [activeCell.ds]: {
        ...tallyAnswers[activeCell.ds],
        [activeCell.prop]: nextVal
      }
    };
    setTallyAnswers(nextAns);
    checkStationBCompletion(nextAns);
  };

  const checkStationBCompletion = (answersObj) => {
    const isComplete = Object.keys(answersObj).every(k =>
      PART_KEYS.every(p => parseInt(answersObj[k][p], 10) === correctValue(k, p))
    );
    if (isComplete) markStationCompleted(1);
  };

  const handleResetStationB = () => {
    setTallyAnswers({
      pizza: { numerator: '', denominator: '', wholeNumber: '', remainder: '' },
      chocolate: { numerator: '', denominator: '', wholeNumber: '', remainder: '' },
      ribbon: { numerator: '', denominator: '', wholeNumber: '', remainder: '' },
      juice: { numerator: '', denominator: '', wholeNumber: '', remainder: '' }
    });
    setTallyList([]);
    setCompletedStations(prev => {
      const updated = [...prev];
      updated[1] = false;
      return updated;
    });
    playSound('explore');
  };

  useEffect(() => {
    setTallyList([]);
  }, [readerDataset]);

  const dsB = DATASETS[readerDataset];

  // -------------------------------------------------------------
  // STATION C: Match the Fraction Part
  // -------------------------------------------------------------
  const [selectedNet, setSelectedNet] = useState(null);
  const [selectedShapeName, setSelectedShapeName] = useState(null);
  const [matches, setMatches] = useState({});

  const leftNets = PART_KEYS.map(k => ({ text: FRACTION_PARTS[k].shortDesc, rep: k }));
  const rightNames = [
    { text: "Denominator", id: "denominator" },
    { text: "Numerator", id: "numerator" },
    { text: "Remainder (Fraction Part)", id: "remainder" },
    { text: "Whole Number Part", id: "wholeNumber" }
  ];

  const handleMatchClick = (side, idx) => {
    if (side === 'left') {
      if (Object.keys(matches).includes(idx.toString())) return;
      setSelectedNet(idx);
      if (selectedShapeName !== null) verifyMatch(idx, selectedShapeName);
    } else {
      if (Object.values(matches).includes(idx)) return;
      setSelectedShapeName(idx);
      if (selectedNet !== null) verifyMatch(selectedNet, idx);
    }
  };

  const verifyMatch = (leftIdx, rightIdx) => {
    const net = leftNets[leftIdx];
    const name = rightNames[rightIdx];

    if (net.rep === name.id) {
      playSound('correct');
      const nextMatches = { ...matches, [leftIdx]: rightIdx };
      setMatches(nextMatches);
      if (Object.keys(nextMatches).length === 4) markStationCompleted(2);
    } else {
      playSound('wrong');
    }
    setSelectedNet(null);
    setSelectedShapeName(null);
  };

  // -------------------------------------------------------------
  // STATION D: Conversion Sandbox
  // -------------------------------------------------------------
  const [sandboxToggles, setSandboxToggles] = useState({
    pizza: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null },
    chocolate: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null },
    ribbon: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null },
    juice: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null }
  });
  const [sandboxDemo, setSandboxDemo] = useState(null); // { ds, feature }
  const [demoTrigger, setDemoTrigger] = useState(0);

  const handleSandboxToggle = (dsId, feature) => {
    const current = sandboxToggles[dsId][feature];
    const nextVal = current === null ? true : current === true ? false : null;

    const correctVal = DATASETS[dsId][feature];
    if (nextVal === correctVal) playSound('explore');
    else if (nextVal !== null) playSound('wrong');

    const nextToggles = {
      ...sandboxToggles,
      [dsId]: {
        ...sandboxToggles[dsId],
        [feature]: nextVal
      }
    };
    setSandboxToggles(nextToggles);
    checkStationDCompletion(nextToggles);
  };

  const checkStationDCompletion = (togglesObj) => {
    const isComplete = Object.keys(togglesObj).every(k => {
      const row = togglesObj[k];
      return row.isGreaterThanTwoWholes === DATASETS[k].isGreaterThanTwoWholes &&
             row.hasEvenDenominator === DATASETS[k].hasEvenDenominator &&
             row.remainderIsMoreThanHalf === DATASETS[k].remainderIsMoreThanHalf;
    });
    if (isComplete) markStationCompleted(3);
  };

  const handleResetStationD = () => {
    setSandboxToggles({
      pizza: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null },
      chocolate: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null },
      ribbon: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null },
      juice: { isGreaterThanTwoWholes: null, hasEvenDenominator: null, remainderIsMoreThanHalf: null }
    });
    setSandboxDemo(null);
    setCompletedStations(prev => {
      const updated = [...prev];
      updated[3] = false;
      return updated;
    });
    playSound('explore');
  };

  const triggerWatchIt = (dsId, feature) => {
    setSandboxDemo({ ds: dsId, feature });
    setDemoTrigger(prev => prev + 1);
    playSound('shapeReveal');
    const featureLabel = feature === 'isGreaterThanTwoWholes' ? 'having more than 2 whole groups' : feature === 'hasEvenDenominator' ? 'an even denominator' : 'a remainder more than half a whole';
    speak(`Watch how the ${DATASETS[dsId].context} fraction shows ${featureLabel}!`);
  };

  const renderDemo = () => {
    if (!sandboxDemo) return null;
    const { ds, feature } = sandboxDemo;
    const dsName = DATASETS[ds].context;
    let icon = '🔢';
    let text = `${dsName}: more than 2 wholes!`;
    if (feature === 'hasEvenDenominator') { icon = '➗'; text = `${dsName}: even denominator!`; }
    if (feature === 'remainderIsMoreThanHalf') { icon = '🟡'; text = `${dsName}: remainder over half!`; }

    return (
      <div key={demoTrigger} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', animation: 'bounceIn 0.5s ease forwards' }}>
        <span style={{ fontSize: '32px' }}>{icon}</span>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--accent-gold)', textAlign: 'center' }}>{text}</span>
      </div>
    );
  };

  return (
    <div style={{ width: '100%' }}>
      <div className="simulate-header">
        <h2 className="simulate-heading">✏️ Simulate</h2>
        <p className="simulate-sub">Explore and discover — no wrong answers!</p>
      </div>

      <div className="simulate-tabs">
        {[
          { id: 0, label: "Anatomy Spinner", badge: "A", color: "#a78bfa" },
          { id: 1, label: "Value Reader", badge: "B", color: "#34d399" },
          { id: 2, label: "Match the Part", badge: "C", color: "#ffbe1a" },
          { id: 3, label: "Conversion Sandbox", badge: "D", color: "#ff8a50" }
        ].map((tab) => (
          <div
            key={tab.id}
            className={`sim-tab ${station === tab.id ? 'sim-tab--active' : ''}`}
            onClick={() => setStation(tab.id)}
          >
            <div className="sim-tab-badge" style={{ backgroundColor: tab.color }}>{tab.badge}</div>
            <span style={{ fontSize: '13px', fontWeight: '700' }}>{tab.label}</span>
            {completedStations[tab.id] && <span style={{ color: 'var(--accent-success-green)' }}>✓</span>}
          </div>
        ))}
      </div>

      <div className="main-card" style={{ minHeight: '520px' }}>

        {/* ================= STATION A: FRACTION ANATOMY SPINNER ================= */}
        {station === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>🍕</span> Fraction Anatomy Spinner</h3>
            <p className="sim-station-instruction">Drag to rotate, pick a dataset, then toggle highlights to explore each part.</p>

            <div className="shape-selector-row">
              {DATASET_KEYS.map((k) => (
                <button
                  key={k}
                  className={`shape-selector-btn ${activeDataset === k ? 'shape-selector-btn--active' : ''}`}
                  onClick={() => { setActiveDataset(k); speak(DATASETS[k].context); playSound('explore'); }}
                >
                  {DATASETS[k].context}
                </button>
              ))}
            </div>

            <FractionRotator
              numerator={dsA.numerator}
              denominator={dsA.denominator}
              wholeNumber={dsA.wholeNumber}
              remainderNum={dsA.remainderNum}
              color={dsA.color}
              highlight={highlightMode}
              size={230}
              showValues
            />

            <div className="highlight-controls">
              {PART_KEYS.map((p) => (
                <button
                  key={p}
                  className={`btn-highlight-toggle ${highlightMode === p ? 'btn-highlight-toggle--active' : ''}`}
                  onClick={() => handleHighlightToggle(p)}
                >
                  Highlight {FRACTION_PARTS[p].name} ({correctValue(activeDataset, p)})
                </button>
              ))}
            </div>

            <div className="property-live-tally">
              <div className="tally-row">
                <span className="tally-item" style={{ color: 'var(--accent-gold)' }}>{dsA.numerator}/{dsA.denominator}</span>
                <span>=</span>
                <span className="tally-item" style={{ color: 'var(--accent-success-green)' }}>{dsA.wholeNumber} whole{dsA.wholeNumber !== 1 ? 's' : ''}</span>
                <span>+</span>
                <span className="tally-item" style={{ color: '#ffbe1a' }}>{dsA.remainderNum}/{dsA.denominator} left over</span>
              </div>
              <div className="tally-classification">
                {dsA.title}
              </div>
            </div>

            <Mascot mood="thinking" bubble={FRACTION_PARTS[highlightMode || 'numerator'].funFact} />
          </div>
        )}

        {/* ================= STATION B: FRACTION VALUE READER ================= */}
        {station === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>🎯</span> Fraction Value Reader</h3>
            <p className="sim-station-instruction">Tap the segments to explore, then fill in the table cells with the number pad.</p>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div className="shape-selector-row" style={{ scale: '0.9' }}>
                  {DATASET_KEYS.map((k) => (
                    <button
                      key={k}
                      className={`shape-selector-btn ${readerDataset === k ? 'shape-selector-btn--active' : ''}`}
                      onClick={() => { setReaderDataset(k); setActiveCell({ ds: k, prop: 'numerator' }); speak(DATASETS[k].context); }}
                    >
                      {DATASETS[k].context}
                    </button>
                  ))}
                </div>

                <FractionRotator
                  numerator={dsB.numerator}
                  denominator={dsB.denominator}
                  wholeNumber={dsB.wholeNumber}
                  remainderNum={dsB.remainderNum}
                  color={dsB.color}
                  size={270}
                  onSegmentClick={handleSegmentClick}
                  tallyMode="segments"
                  activeTallyList={tallyList}
                />

                <div style={{ fontSize: '12px', fontWeight: '800', color: 'var(--accent-gold)' }}>
                  Segments Read: {tallyList.length} / {dsB.numerator}
                </div>
              </div>

              <div style={{ flex: '1', minWidth: '260px', display: 'flex', flexDirection: 'column' }}>
                <div className="table-scroll-container">
                  <table className="property-match-table">
                    <thead>
                      <tr><th>Dataset</th><th>Num.</th><th>Denom.</th><th>Whole</th><th>Rem.</th></tr>
                    </thead>
                    <tbody>
                      {DATASET_KEYS.map((k) => {
                        const cellStyle = (prop) => {
                          const val = tallyAnswers[k][prop];
                          if (val === '') return 'table-input-cell';
                          const isCorrect = val === correctValue(k, prop);
                          return `table-input-cell ${isCorrect ? 'table-input-cell--correct' : 'table-input-cell--incorrect'} ${activeCell.ds === k && activeCell.prop === prop ? 'table-input-cell--active' : ''}`;
                        };
                        return (
                          <tr key={k}>
                            <td className="cell-shape-name">{DATASETS[k].context}</td>
                            {PART_KEYS.map((p) => (
                              <td key={p}>
                                <div className={cellStyle(p)} onClick={() => { setActiveCell({ ds: k, prop: p }); setReaderDataset(k); }}>
                                  {tallyAnswers[k][p]}
                                </div>
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px', marginBottom: '10px' }}>
                  <button
                    className="btn-nav-outline"
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                    onClick={handleResetStationB}
                  >
                    🔄 Reset Answers
                  </button>
                </div>

                <div className="num-pad-overlay">
                  <div className="num-pad-grid">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => (
                      <button key={n} className="num-btn" onClick={() => handleNumPadInput(n.toString())}>{n}</button>
                    ))}
                    <button className="num-btn num-btn--back" onClick={() => handleNumPadInput('C')}>Clear</button>
                    <button className="num-btn num-btn--submit" onClick={() => handleNumPadInput('✓')}>Check</button>
                  </div>
                </div>
              </div>
            </div>

            <Mascot mood="curious" bubble="Need help? Tap the segments to explore, then use the number pad to type the value you found!" />
          </div>
        )}

        {/* ================= STATION C: MATCH THE FRACTION PART ================= */}
        {station === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>🧩</span> Match the Fraction Part</h3>
            <p className="sim-station-instruction">Match each description with the correct fraction part name.</p>

            <div className="unfold-sandbox">
              <div style={{ width: '100%', height: '100px', backgroundColor: 'var(--surface-pill-darkest)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: 'var(--accent-gold)', fontWeight: '700', gap: '8px', textAlign: 'center', padding: '0 12px' }}>
                {selectedNet !== null ? (
                  <>
                    <span>🔍 Description:</span>
                    <span>{leftNets[selectedNet].text}</span>
                  </>
                ) : (
                  <span>Select a card on the left to start matching!</span>
                )}
              </div>

              <div className="matching-game">
                <div className="match-left">
                  {leftNets.map((net, i) => {
                    const isMatched = Object.keys(matches).includes(i.toString());
                    const isSelected = selectedNet === i;
                    return (
                      <div key={i} className={`match-card ${isSelected ? 'match-card--selected' : ''} ${isMatched ? 'match-card--completed' : ''}`} onClick={() => handleMatchClick('left', i)}>
                        <span>{net.text}</span>
                        {isMatched && <span>✓</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="match-right">
                  {rightNames.map((name, i) => {
                    const matchValue = Object.values(matches).indexOf(i);
                    const isMatched = matchValue !== -1;
                    const isSelected = selectedShapeName === i;
                    return (
                      <div key={i} className={`match-card ${isSelected ? 'match-card--selected' : ''} ${isMatched ? 'match-card--completed' : ''}`} onClick={() => handleMatchClick('right', i)}>
                        <span>{FRACTION_PARTS[name.id].emoji} {name.text}</span>
                        {isMatched && <span>Matched</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <Mascot mood="thinking" bubble="The numerator counts what we have! The denominator sets the size of one whole! What about whole numbers and remainders?" />
          </div>
        )}

        {/* ================= STATION D: CONVERSION SANDBOX ================= */}
        {station === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>🔍</span> Conversion Sandbox</h3>
            <p className="sim-station-instruction">More than 2 wholes? Even denominator? Remainder over half? Toggle YES/NO, then watch the demo.</p>

            <div className="physics-sandbox">
              <div className="sandbox-row" style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                <th>Dataset</th>
                <th>&gt; 2 Wholes?</th>
                <th>Even Denom.?</th>
                <th>Rem. &gt; Half?</th>
              </div>

              {DATASET_KEYS.map((k) => {
                const toggles = sandboxToggles[k];
                const btnStyle = (feature, expected) => {
                  const state = toggles[feature];
                  if (state === null) return 'sandbox-toggle-btn';
                  if (state === true) return expected === true ? 'sandbox-toggle-btn sandbox-toggle-btn--yes' : 'sandbox-toggle-btn sandbox-toggle-btn--no';
                  return expected === false ? 'sandbox-toggle-btn sandbox-toggle-btn--no' : 'sandbox-toggle-btn sandbox-toggle-btn--yes';
                };

                return (
                  <div key={k} className="sandbox-row">
                    <td className="physics-shape-name">{DATASETS[k].context}</td>

                    <td>
                      <button className={btnStyle('isGreaterThanTwoWholes', DATASETS[k].isGreaterThanTwoWholes)} onClick={() => handleSandboxToggle(k, 'isGreaterThanTwoWholes')}>
                        {toggles.isGreaterThanTwoWholes === null ? 'Toggle' : toggles.isGreaterThanTwoWholes ? 'YES' : 'NO'}
                      </button>
                      {toggles.isGreaterThanTwoWholes === DATASETS[k].isGreaterThanTwoWholes && (
                        <button className="watch-it-btn" onClick={() => triggerWatchIt(k, 'isGreaterThanTwoWholes')} style={{ marginLeft: '4px', padding: '3px 6px', fontSize: '9px' }}>👀</button>
                      )}
                    </td>

                    <td>
                      <button className={btnStyle('hasEvenDenominator', DATASETS[k].hasEvenDenominator)} onClick={() => handleSandboxToggle(k, 'hasEvenDenominator')}>
                        {toggles.hasEvenDenominator === null ? 'Toggle' : toggles.hasEvenDenominator ? 'YES' : 'NO'}
                      </button>
                      {toggles.hasEvenDenominator === DATASETS[k].hasEvenDenominator && (
                        <button className="watch-it-btn" onClick={() => triggerWatchIt(k, 'hasEvenDenominator')} style={{ marginLeft: '4px', padding: '3px 6px', fontSize: '9px' }}>👀</button>
                      )}
                    </td>

                    <td>
                      <button className={btnStyle('remainderIsMoreThanHalf', DATASETS[k].remainderIsMoreThanHalf)} onClick={() => handleSandboxToggle(k, 'remainderIsMoreThanHalf')}>
                        {toggles.remainderIsMoreThanHalf === null ? 'Toggle' : toggles.remainderIsMoreThanHalf ? 'YES' : 'NO'}
                      </button>
                      {toggles.remainderIsMoreThanHalf === DATASETS[k].remainderIsMoreThanHalf && (
                        <button className="watch-it-btn" onClick={() => triggerWatchIt(k, 'remainderIsMoreThanHalf')} style={{ marginLeft: '4px', padding: '3px 6px', fontSize: '9px' }}>👀</button>
                      )}
                    </td>
                  </div>
                );
              })}

              <div className="physics-stage-viewport" style={{ alignItems: 'center', justifyContent: 'center' }}>
                <div className="physics-floor" />
                <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '10px', color: 'var(--text-muted-lavender)' }}>
                  Demo Arena: {sandboxDemo ? `${DATASETS[sandboxDemo.ds].context}` : 'Click the Eye 👀 icon to test'}
                </div>
                {renderDemo()}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px', marginBottom: '10px' }}>
              <button
                className="btn-nav-outline"
                style={{ padding: '6px 12px', fontSize: '12px' }}
                onClick={handleResetStationD}
              >
                🔄 Reset Sandbox
              </button>
            </div>

            <Mascot mood="happy" bubble="Chocolate and Pizza have even denominators! Ribbon and Juice have remainders bigger than half!" />
          </div>
        )}

      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
        <button
          className="btn-nav-outline"
          onClick={() => { if (station > 0) setStation(prev => prev - 1); }}
          disabled={station === 0}
        >
          🠔 Previous Station
        </button>

        {station < 3 ? (
          <button className="btn-nav-outline" onClick={() => setStation(prev => prev + 1)}>
            Next Station ➔
          </button>
        ) : (
          <button
            className="btn-gold"
            onClick={onNext}
            style={{ padding: '12px 28px', fontSize: '15px' }}
          >
            Begin Challenge Game! ➔
          </button>
        )}
      </div>
    </div>
  );
}
