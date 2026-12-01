/**
 * Small navy sparkle with gold sparks that blink on and off in turn.
 * Decorative only: the link text carries the meaning.
 */
function sparkle(cx: number, cy: number, r: number): string {
  const p = (x: number, y: number) => `${(cx + x * r).toFixed(2)} ${(cy + y * r).toFixed(2)}`;
  const a = 0.07;
  const c = 0.35;
  return (
    `M${p(0, -1)}C${p(a, -c)} ${p(c, -a)} ${p(1, 0)}` +
    `C${p(c, a)} ${p(a, c)} ${p(0, 1)}` +
    `C${p(-a, c)} ${p(-c, a)} ${p(-1, 0)}` +
    `C${p(-c, -a)} ${p(-a, -c)} ${p(0, -1)}Z`
  );
}

const MAIN = sparkle(11, 15, 10);
const SPARK_TOP = sparkle(23, 6, 5.6);
const SPARK_BOTTOM = sparkle(23.5, 22, 4.4);

export default function MatchSparkle({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 28 28"
      width={size}
      height={size}
      className={`inline-block shrink-0 overflow-visible ${className}`}
    >
      <path d={MAIN} fill="#001353" />
      <path className="ms-blink" style={{ animationDelay: "0s" }} d={SPARK_TOP} fill="#FCB730" />
      <path className="ms-blink" style={{ animationDelay: "1.1s" }} d={SPARK_BOTTOM} fill="#FCB730" />
      <circle className="ms-blink" style={{ animationDelay: "2s" }} cx="3.5" cy="4.5" r="1.6" fill="#FCB730" />
    </svg>
  );
}
