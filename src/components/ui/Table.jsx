import { useState } from 'react';
import { COLORS } from '../../theme';

export function Table({ cols, rows, emptyMsg = 'No records found.' }) {
  const [hoveredRow, setHoveredRow] = useState(null);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            {cols.map((c) => (
              <th
                key={c}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  color: COLORS.textMuted,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                  fontSize: 11,
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={cols.length}
                style={{ padding: 32, textAlign: 'center', color: COLORS.textMuted }}
              >
                {emptyMsg}
              </td>
            </tr>
          ) : (
            rows.map((r, i) => (
              <tr
                key={i}
                style={{
                  borderBottom: `1px solid ${COLORS.border}22`,
                  background: hoveredRow === i ? COLORS.navyLight + '55' : 'transparent',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={() => setHoveredRow(i)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                {r.map((cell, j) => (
                  <td
                    key={j}
                    style={{ padding: '10px 12px', color: COLORS.textPrimary, verticalAlign: 'middle' }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
