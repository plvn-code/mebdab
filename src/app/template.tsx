/** Re-mounts on every navigation → soft page-in animation (see .pt in globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pt">{children}</div>;
}
