// src/components/ui/Pill.jsx
import { styles } from "../../styles/styles";

export default function Pill({ children, tone = "dark" }) {
  const s = tone === "light" ? styles.pillLight : styles.pillDark;
  return <span style={s}>{children}</span>;
}