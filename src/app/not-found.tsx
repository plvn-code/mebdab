import Link from "next/link";
import { getTr } from "@/i18n/server";

export default async function NotFound() {
  const { tr } = await getTr();
  return (
    <div className="page nf wrap">
      <p className="eyebrow">404</p>
      <h1 className="display">{tr("Tej strony nie ma — ale meble zrobimy na wymiar.", "This page doesn't exist — but we can make furniture to measure.")}</h1>
      <Link href="/" className="btn">{tr("Strona główna", "Home")}</Link>
    </div>
  );
}
