import React from 'react';

// ---- 3D Vector Math Utilities (same approach as the shape/bar-graph engine) ----
function rotateY(point, angleRad) {
  const [x, y, z] = point;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return [x * cos - z * sin, y, x * sin + z * cos];
}

function rotateX(point, angleRad) {
  const [x, y, z] = point;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return [x, y * cos - z * sin, y * sin + z * cos];
}

function project(point, width, height, scale) {
  const [x, y] = point;
  const cx = width / 2;
  const cy = height / 2 + height * 0.18;
  return [cx + x * scale, cy - y * scale];
}

function isFaceVisible(p0, p1, p2) {
  const [x0, y0] = p0;
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  return (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0) > 0;
}

function shadeColor(hex, percent) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.min(255, Math.max(0, Math.round(r + (percent / 100) * 255)));
  g = Math.min(255, Math.max(0, Math.round(g + (percent / 100) * 255)));
  b = Math.min(255, Math.max(0, Math.round(b + (percent / 100) * 255)));
  return `rgb(${r},${g},${b})`;
}

/**
 * FractionBar3D — renders a rotatable, highlight-able 3D "improper fraction"
 * as stacked equal segments: each column is ONE whole, split into
 * `denominator` equal blocks; filled blocks (gold-ish) count the numerator.
 * Parallel component to BarGraph3D.jsx, but for fraction anatomy.
 */
export default function FractionBar3D({
  numerator = 7,
  denominator = 4,
  wholeNumber = 1,
  remainderNum = 3,
  color = '#FFBE1A',
  highlight = null, // 'numerator' | 'denominator' | 'wholeNumber' | 'remainder'
  rotationX = -20,
  rotationY = 18,
  size = 240,
  onSegmentClick = null,
  tallyMode = null, // 'segments'
  activeTallyList = [], // array of "g-s" strings
  showValues = false,
}) {
  const width = size * 1.35;
  const height = size;
  const scale = size * 0.052;
  const angleRadX = (rotationX * Math.PI) / 180;
  const angleRadY = (rotationY * Math.PI) / 180;

  const numGroups = wholeNumber + (remainderNum > 0 ? 1 : 0);
  const n = Math.max(numGroups, 1);
  const colW = 1.6;
  const colD = 1.6;
  const gap = 0.9;
  const totalW = n * (colW + gap) - gap;
  const startX = -totalW / 2 + colW / 2;
  const segH = 6 / denominator; // total column height stays ~6 world units for any denominator

  const transform = (p) => {
    let r = rotateY(p, angleRadY);
    r = rotateX(r, angleRadX);
    return r;
  };

  const polys = [];

  // ---- Floor plate ----
  {
    const fw = totalW / 2 + 1.4;
    const floorPts3D = [
      [-fw, 0, -1.4], [fw, 0, -1.4], [fw, 0, 1.4], [-fw, 0, 1.4],
    ].map(transform);
    const projected = floorPts3D.map((p) => project(p, width, height, scale));
    const avgZ = floorPts3D.reduce((a, p) => a + p[2], 0) / 4;
    polys.push({ pts: projected, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.06)', z: avgZ - 999, key: 'floor' });
  }

  // ---- Whole-line marker (dashed line at height = 1 whole, i.e. denominator segments up) ----
  {
    const gw = totalW / 2 + 1.4;
    const wholeY = denominator * segH;
    const linePts3D = [[-gw, wholeY, -1.4], [gw, wholeY, -1.4]].map(transform);
    const projected = linePts3D.map((p) => project(p, width, height, scale));
    const avgZ = linePts3D.reduce((a, p) => a + p[2], 0) / 2;
    polys.push({
      pts: projected, line: true,
      stroke: highlight === 'denominator' ? 'rgba(255,138,80,0.6)' : 'rgba(255,255,255,0.08)',
      z: avgZ - 500, key: 'whole-line', dash: '3 3',
    });
  }

  // ---- Groups (each group = one "whole" split into `denominator` segments) ----
  for (let g = 0; g < numGroups; g++) {
    const isCompleteWhole = g < wholeNumber;
    const filledCount = isCompleteWhole ? denominator : remainderNum;
    const cx = startX + g * (colW + gap);
    const hw = colW / 2;
    const hd = colD / 2;

    for (let s = 0; s < denominator; s++) {
      const y0 = s * segH + s * 0.06; // small gap between segments
      const y1 = y0 + segH * 0.86;
      const isFilled = s < filledCount;
      const segKey = `${g}-${s}`;
      const isCounted = activeTallyList.includes(segKey);

      const verts = [
        [cx - hw, y0, hd], [cx + hw, y0, hd], [cx + hw, y1, hd], [cx - hw, y1, hd], // front
        [cx - hw, y0, -hd], [cx + hw, y0, -hd], [cx + hw, y1, -hd], [cx - hw, y1, -hd], // back
      ];

      const faceDefs = [
        { idx: [0, 1, 2, 3], shift: 14, name: 'front' },
        { idx: [1, 5, 6, 2], shift: -8, name: 'right' },
        { idx: [3, 2, 6, 7], shift: 26, name: 'top' },
      ];

      let baseColor = isFilled ? color : 'rgba(255,255,255,0.06)';
      if (highlight === 'numerator' && isFilled) baseColor = '#FFBE1A';
      if (highlight === 'denominator') baseColor = isFilled ? shadeColor(color, -10) : 'rgba(255,138,80,0.18)';
      if (highlight === 'wholeNumber') baseColor = isCompleteWhole && isFilled ? '#34D399' : (isFilled ? shadeColor(color, -30) : 'rgba(255,255,255,0.06)');
      if (highlight === 'remainder') baseColor = (!isCompleteWhole && isFilled) ? '#FFBE1A' : (isFilled ? shadeColor(color, -35) : 'rgba(255,255,255,0.06)');
      if (isCounted) baseColor = '#22c55e';

      const projectedVerts = verts.map((v) => {
        const r = transform(v);
        return { p: project(r, width, height, scale), z: r[2] };
      });

      if (!isFilled && highlight === null) {
        // keep empty segments subtle when nothing is highlighted
      }

      faceDefs.forEach((f) => {
        const p0 = projectedVerts[f.idx[0]].p;
        const p1 = projectedVerts[f.idx[1]].p;
        const p2 = projectedVerts[f.idx[2]].p;
        if (!isFaceVisible(p0, p1, p2)) return;
        const pts = f.idx.map((ix) => projectedVerts[ix].p);
        const avgZ = f.idx.reduce((a, ix) => a + projectedVerts[ix].z, 0) / f.idx.length;
        polys.push({
          pts,
          fill: typeof baseColor === 'string' && baseColor.startsWith('#') ? shadeColor(baseColor, f.shift) : baseColor,
          stroke: 'rgba(0,0,0,0.25)',
          z: avgZ,
          key: `seg-${g}-${s}-${f.name}`,
          onClick: onSegmentClick && tallyMode === 'segments' ? () => onSegmentClick(g, s) : null,
          clickable: !!(onSegmentClick && tallyMode === 'segments'),
        });
      });
    }

    // Label anchor at base-front-center for the group (Whole 1, Whole 2, or "+ r/d")
    const labelAnchor3D = transform([cx, -0.6, hd + 0.1]);
    const labelProj = project(labelAnchor3D, width, height, scale);
    const groupLabel = isCompleteWhole ? `Whole ${g + 1}` : `+${remainderNum}/${denominator}`;
    polys.push({
      key: `label-${g}`,
      textLabel: groupLabel,
      x: labelProj[0],
      y: labelProj[1],
      z: labelAnchor3D[2] + 300,
      dim: highlight !== null && !(highlight === 'wholeNumber' && isCompleteWhole) && !(highlight === 'remainder' && !isCompleteWhole),
      strong: (highlight === 'wholeNumber' && isCompleteWhole) || (highlight === 'remainder' && !isCompleteWhole),
    });

    if (showValues) {
      const valAnchor3D = transform([cx, denominator * segH + 0.6, hd]);
      const valProj = project(valAnchor3D, width, height, scale);
      polys.push({
        key: `value-${g}`,
        textLabel: `${filledCount}/${denominator}`,
        x: valProj[0],
        y: valProj[1],
        z: valAnchor3D[2] + 900,
        valueTag: true,
      });
    }
  }

  polys.sort((a, b) => a.z - b.z);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ overflow: 'visible' }}>
      <text x={width / 2} y={14} textAnchor="middle" fontSize={Math.max(12, size * 0.05)} fontWeight="800" fill="var(--accent-gold)">
        {numerator}/{denominator}
      </text>
      {polys.map((el) => {
        if (el.textLabel) {
          return (
            <text
              key={el.key}
              x={el.x}
              y={el.y}
              textAnchor="middle"
              fontSize={el.valueTag ? Math.max(10.5, size * 0.045) : Math.max(9.5, size * 0.042)}
              fontWeight={el.strong ? 800 : 700}
              fill={el.valueTag ? '#22c55e' : el.strong ? '#ffbe1a' : el.dim ? 'rgba(255,255,255,0.35)' : 'var(--text-muted-lavender)'}
            >
              {el.textLabel}
            </text>
          );
        }
        if (el.line) {
          return (
            <line
              key={el.key}
              x1={el.pts[0][0]} y1={el.pts[0][1]}
              x2={el.pts[1][0]} y2={el.pts[1][1]}
              stroke={el.stroke}
              strokeWidth={el.strokeW || 1.5}
              strokeDasharray={el.dash || 'none'}
            />
          );
        }
        return (
          <polygon
            key={el.key}
            points={el.pts.map((p) => p.join(',')).join(' ')}
            fill={el.fill}
            stroke={el.stroke}
            strokeWidth="1"
            onClick={el.onClick || undefined}
            style={el.clickable ? { cursor: 'pointer' } : undefined}
          />
        );
      })}
    </svg>
  );
}
