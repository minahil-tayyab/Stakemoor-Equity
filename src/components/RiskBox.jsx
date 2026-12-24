export default function RiskBox({ children }) {
  return (
    <aside className="risk-box">
      <h3>Risk Disclosure</h3>
      <p>{children}</p>
    </aside>
  );
}
