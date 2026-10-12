export default function RiskBox({ children }) {
  return (
    <aside className="risk-box">
      <h4>Risk Disclosure</h4>
      <p>{children}</p>
    </aside>
  );
}
