import { LEAF_D } from "@/data/leaf-path";

/** Oak leaf from the client's original logo + a refined serif wordmark. */
export function Leaf({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg className={`leaf ${draw ? "leaf--draw" : ""} ${className}`} viewBox="60 148 220 270" aria-hidden="true">
      <path transform="translate(0,-30.5288)" d={LEAF_D} pathLength={1} />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <Leaf />
      <span className="logo__word">
        MEB&nbsp;DĄB
        <small>meble na wymiar · 1989</small>
      </span>
    </span>
  );
}
