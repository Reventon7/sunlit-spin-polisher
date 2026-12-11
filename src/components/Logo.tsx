export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="193 151 888 330" role="img" aria-label="OTO">
      <use href="/oto-mark.svg#oto-logo" />
    </svg>
  );
}
