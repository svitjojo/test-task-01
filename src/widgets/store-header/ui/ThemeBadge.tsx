export function ThemeBadge({ themeName }: { themeName: string }) {
  return (
    <span className="absolute top-24 right-24 inline-block text-xs font-semibold px-3 py-1.5 rounded-full bg-badge-bg text-badge-text">
      {themeName}
    </span>
  );
}
