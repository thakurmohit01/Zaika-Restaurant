export default function VegDot({ veg, size = 'md' }) {
  const label = veg ? 'Vegetarian' : 'Non-Vegetarian';
  const borderColor = veg ? 'border-[#1B7F37]' : 'border-[#9E2A2B]';
  const fillColor = veg ? 'bg-[#1B7F37]' : 'bg-[#9E2A2B]';
  const outerSize = size === 'sm' ? 'w-3.5 h-3.5 rounded-[2px]' : 'w-4 h-4 rounded-[3px]';
  const innerSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return (
    <span
      className={`inline-flex items-center justify-center border ${borderColor} ${outerSize} shrink-0`}
      title={label}
      aria-label={label}
    >
      <span className={`${innerSize} rounded-full ${fillColor}`} />
    </span>
  );
}
