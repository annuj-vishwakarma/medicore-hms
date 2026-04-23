import { COLORS } from '../../theme';

const baseInputStyle = {
  background: COLORS.inputBg,
  border: `1.5px solid ${COLORS.inputBorder}`,
  borderRadius: 10,
  padding: '10px 14px',
  color: COLORS.textPrimary,
  fontSize: 13,
  outline: 'none',
  width: '100%',
  fontFamily: 'inherit',
  transition: 'all 0.2s ease',
  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
};

export function Input({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  options,
  required,
  style = {},
  disabled = false,
  rows,
}) {
  const handleChange = (e) => onChange(e.target.value);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 7, ...style }}>
      {label && (
        <label style={{
          fontSize: 12,
          color: COLORS.textSecondary,
          fontWeight: 600,
          letterSpacing: 0.3,
          textTransform: 'uppercase',
        }}>
          {label}
          {required && <span style={{ color: COLORS.red }}> *</span>}
        </label>
      )}

      {options ? (
        <select
          value={value}
          onChange={handleChange}
          disabled={disabled}
          style={{
            ...baseInputStyle,
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.6 : 1,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = COLORS.teal;
            e.currentTarget.style.boxShadow = `inset 0 2px 4px rgba(0, 0, 0, 0.05), 0 0 0 3px ${COLORS.teal}22`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = COLORS.inputBorder;
            e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
          }}
        >
          <option value="">— Select —</option>
          {options.map((o) => (
            <option key={o.value ?? o} value={o.value ?? o}>
              {o.label ?? o}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows={rows}
          disabled={disabled}
          style={{ ...baseInputStyle, resize: 'vertical', opacity: disabled ? 0.6 : 1 }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = COLORS.teal;
            e.currentTarget.style.boxShadow = `inset 0 2px 4px rgba(0, 0, 0, 0.05), 0 0 0 3px ${COLORS.teal}22`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = COLORS.inputBorder;
            e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
          }}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          style={{ ...baseInputStyle, opacity: disabled ? 0.6 : 1 }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = COLORS.teal;
            e.currentTarget.style.boxShadow = `inset 0 2px 4px rgba(0, 0, 0, 0.05), 0 0 0 3px ${COLORS.teal}22`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = COLORS.inputBorder;
            e.currentTarget.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.05)';
          }}
        />
      )}
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || 'Search…'}
      style={{
        ...baseInputStyle,
        maxWidth: 320,
        paddingLeft: 14,
      }}
    />
  );
}
