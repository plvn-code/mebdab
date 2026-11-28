"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useLang } from "@/i18n/client";
import type { Project } from "@/lib/data";
import { CATS, catLabel } from "@/lib/cats";
import { ProjectCard } from "./ProjectCard";

const RATIOS = ["4/5", "1/1", "4/5", "3/4", "4/5", "1/1"];

/** Filterable editorial grid for /realizacje (?k=kuchnie). */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const { lang, tr, pk } = useLang();
  const sp = useSearchParams();
  const router = useRouter();
  const k = sp.get("k") || "";
  const list = useMemo(() => (k ? projects.filter((p) => p.cats.includes(k as never)) : projects), [k, projects]);

  const set = (v: string) => router.replace(v ? `/realizacje?k=${v}` : "/realizacje", { scroll: false });

  return (
    <>
      <div className="filters" role="tablist" aria-label={tr("Kategorie", "Categories")}>
        <button role="tab" aria-selected={!k} className={!k ? "on" : ""} onClick={() => set("")}>
          {tr("Wszystkie", "All")} <sup>{projects.length}</sup>
        </button>
        {CATS.map((c) => (
          <button role="tab" key={c} aria-selected={k === c} className={k === c ? "on" : ""} onClick={() => set(c)}>
            {pk(catLabel[c])} <sup>{projects.filter((p) => p.cats.includes(c)).length}</sup>
          </button>
        ))}
      </div>
      <div className="pgrid" key={k}>
        {list.map((p, i) => (
          <ProjectCard key={p.slug} p={p} lang={lang} ratio={RATIOS[i % RATIOS.length]} delay={(i % 3) * 0.08} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        ))}
      </div>
    </>
  );
}
