type CapabilityListProps = {
  capabilities: readonly string[];
  label?: string;
};

export function CapabilityList({
  capabilities,
  label = "Capabilities",
}: CapabilityListProps) {
  return (
    <div className="home-capability-list">
      <p>{label}</p>
      <ul>
        {capabilities.map((capability) => (
          <li key={capability}>{capability}</li>
        ))}
      </ul>
    </div>
  );
}
