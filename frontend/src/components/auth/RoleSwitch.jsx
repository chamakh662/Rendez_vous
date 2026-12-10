function RoleSwitch({ active, onChange }) {
  const options = [
    { role: "client", label: "👤 Client" },
    { role: "professional", label: "🏢 Professionnel" },
  ];

  return (
    <div
      className="role-switch"
      role="tablist"
      aria-label="Type de compte"
    >
      {options.map(({ role, label }) => (
        <button
          key={role}
          type="button"
          role="tab"
          aria-selected={active === role}
          className={`role-switch-btn${active === role ? " active" : ""}`}
          onClick={() => active !== role && onChange(role)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default RoleSwitch;