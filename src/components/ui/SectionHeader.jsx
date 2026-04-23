import { COLORS } from "../../theme";

export function SectionHeader({ title, action }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
      flexWrap: "wrap",
      gap: 14,
      paddingBottom: 16,
      borderBottom: `1px solid ${COLORS.border}`,
    }}>
      <h2 style={{
        margin: 0,
        fontSize: 22,
        fontWeight: 800,
        color: COLORS.textPrimary,
        letterSpacing: "-0.4px",
      }}>
        {title}
      </h2>
      {action && (
        <div style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          flexWrap: "wrap",
        }}>
          {action}
        </div>
      )}
    </div>
  );
}
