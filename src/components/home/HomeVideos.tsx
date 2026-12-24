import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@/lib/router-compat";
import { Play, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { type LibraryVideo, useMediaSource, useVideoSource } from "@/lib/videoLibrary";

export type HomeVideo = LibraryVideo;
export type WelcomeVideo = LibraryVideo;

function FullVideo({ item, onClose }: { item: LibraryVideo; onClose: () => void }) {
  const url = useMediaSource(item);
  const poster = useVideoSource(item.poster_url);
  return <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}><DialogContent className="max-w-5xl border-border bg-background p-2 sm:p-4 [&>button]:text-foreground"><DialogTitle className="sr-only">{item.title}</DialogTitle><video src={url} poster={poster} autoPlay controls playsInline className="max-h-[80dvh] w-full bg-background object-contain" onEnded={onClose} /><p className="px-2 text-sm text-muted-foreground">{item.description}</p></DialogContent></Dialog>;
}

export function WelcomeHero({ video, seen, onDismiss }: { video: WelcomeVideo | null; seen: boolean; onDismiss: () => void }) {
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState(false);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const source = useMediaSource(video);
  const poster = useVideoSource(video?.poster_url);
  if (!video || seen || closed) return null;
  const finish = () => { setOpen(false); setClosed(true); onDismiss(); };
  return <>
    <section className="relative h-[208px] overflow-hidden rounded-[22px] bg-secondary" aria-label="Welcome to UWAZI" data-testid="welcome-hero">
       <video src={reduced ? undefined : source} poster={poster} muted autoPlay={!reduced} loop playsInline preload="metadata" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-background/25 pointer-events-none" />
      <span className="absolute left-4 top-4 rounded-full border border-border bg-background/75 px-3 py-1 text-[11px] font-bold text-foreground backdrop-blur-md">WELCOME TO UWAZI</span>
      <Button size="icon" variant="secondary" onClick={finish} title="Close welcome video" aria-label="Close welcome video" className="absolute right-3 top-3 rounded-full"><X /></Button>
      <Button size="icon" onClick={() => setOpen(true)} title="Play welcome video with sound" aria-label="Play welcome video with sound" className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md"><Play className="fill-current" /></Button>
      <div className="absolute bottom-4 left-4 text-sm font-semibold text-foreground drop-shadow-md">Your city. Your voice. Your next step.</div>
    </section>
     {open && <FullVideo item={video} onClose={finish} />}
  </>;
}

function Clip({ clip, active, onOpen }: { clip: HomeVideo; active: boolean; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const source = useMediaSource(clip);
  const poster = useVideoSource(clip.poster_url);
  useEffect(() => { if (active && source) ref.current?.play().catch(() => {}); else { ref.current?.pause(); if (ref.current) ref.current.currentTime = 0; } }, [active, source]);
  const minutes = clip.length_seconds > 0 ? `${Math.floor(clip.length_seconds / 60)}:${String(clip.length_seconds % 60).padStart(2, "0")}` : null;
  return <div data-clip-id={clip.id} className="relative h-[200px] w-[150px] shrink-0 snap-start overflow-hidden rounded-[8px] border border-border bg-secondary">
     <video ref={ref} src={source} poster={poster} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/10 to-transparent" />
    <Button variant="ghost" onClick={onOpen} aria-label={`Play ${clip.title} with sound`} className="absolute inset-0 h-full w-full flex-col items-start justify-end gap-1.5 rounded-none p-3 text-left text-foreground hover:bg-background/10 hover:text-foreground">
      <span className="mb-auto flex w-full items-start justify-between gap-1 text-[10px] font-bold"><span className="rounded bg-primary px-1.5 py-0.5 text-primary-foreground">{clip.tag}</span>{minutes && <span className="rounded bg-background/80 px-1.5 py-0.5 text-foreground">{minutes}</span>}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"><Play className="fill-current" /></span>
      <span className="line-clamp-2 w-full whitespace-normal text-xs font-semibold leading-snug">{clip.title}</span>
    </Button>
  </div>;
}

const LESSON_BY_TOPIC: [RegExp, string][] = [
  [/hous|home|zoning/i, "how-housing-gets-built"],
  [/school|educat|youth/i, "who-runs-your-schools"],
  [/health|wellbeing/i, "public-health-near-you"],
  [/road|bus|transit|transport|mobility|infrastructure/i, "roads-buses-and-you"],
];
const DIM_TO_SLUG: Record<string, string> = { "housing-development": "how-housing-gets-built", "education-youth": "who-runs-your-schools", "health-wellbeing": "public-health-near-you", "infrastructure-mobility": "roads-buses-and-you" };
function lessonSlugFor(clip: HomeVideo) {
  const dim = clip.dimension_slug?.replace(/_/g, "-");
  if (dim && DIM_TO_SLUG[dim]) return DIM_TO_SLUG[dim];
  return LESSON_BY_TOPIC.find(([re]) => re.test(`${clip.tag} ${clip.title}`))?.[1] ?? null;
}

export function WatchAndLearn({ videos, topIssues, allowCellular }: { videos: HomeVideo[]; topIssues: string[]; allowCellular: boolean }) {
  const [selected, setSelected] = useState<HomeVideo | null>(null);
  const [mostVisible, setMostVisible] = useState<string | null>(null);
  const [wifi, setWifi] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const ratios = useRef<Record<string, number>>({});
  const [pageVisible, setPageVisible] = useState(document.visibilityState === "visible");
  const { user } = useAuth();
  const navigate = useNavigate();
  const [lessonIds, setLessonIds] = useState<Record<string, string>>({});
  useEffect(() => {
    supabase.from("lessons").select("id,slug").eq("is_published", true).in("slug", Object.values(DIM_TO_SLUG))
      .then(({ data }) => setLessonIds(Object.fromEntries((data ?? []).map((l) => [l.slug, l.id]))));
  }, []);
  const openClip = (clip: HomeVideo) => {
    const slug = lessonSlugFor(clip);
    const id = slug ? lessonIds[slug] : undefined;
    if (id) navigate(`/app/learn?lesson=${id}`); else setSelected(clip);
  };
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { type?: string | undefined; effectiveType?: string | undefined; addEventListener?: ((type: string, fn: () => void) => void) | undefined; removeEventListener?: ((type: string, fn: () => void) => void) | undefined } | undefined }).connection;
    const check = () => setWifi(navigator.onLine && connection?.type === "wifi");
    check(); connection?.addEventListener?.("change", check);
    return () => connection?.removeEventListener?.("change", check);
  }, []);
  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  useEffect(() => {
    if (!scroller.current || !videos.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { const id = (entry.target as HTMLElement).dataset["clipId"]; if (id) ratios.current[id] = entry.intersectionRatio; });
      const first = Object.entries(ratios.current).sort((a, b) => b[1] - a[1])[0];
      setMostVisible(first && first[1] >= 0.5 ? first[0] : null);
    }, { root: scroller.current, threshold: [0, .25, .5, .75, 1] });
    scroller.current.querySelectorAll("[data-clip-id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [videos]);
  if (!videos.length) return null;
  const ordered = [...videos].sort((a, b) => Number(topIssues.includes(b.dimension_slug ?? "")) - Number(topIssues.includes(a.dimension_slug ?? "")) || a.sort_order - b.sort_order);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return <section className="space-y-3" aria-label="Watch and learn" data-testid="video-row">
    <div className="flex items-end justify-between gap-3"><h2 className="font-heading text-xl text-foreground">Watch and learn</h2><Link to="/app/watch" className="flex items-center gap-1 text-xs font-semibold text-primary">All in Favor <ArrowUpRight className="h-4 w-4" /></Link></div>
    <div ref={scroller} className="flex snap-x gap-3 overflow-x-auto pb-2" data-testid="clip-scroller">
      {ordered.map((clip) => <Clip key={clip.id} clip={clip} active={!!user && !selected && !reduced && (wifi || allowCellular) && mostVisible === clip.id && pageVisible} onOpen={() => openClip(clip)} />)}
    </div>
    <Button asChild variant="ghost" size="sm"><Link to="/app/watch">See all <ArrowUpRight className="h-4 w-4" /></Link></Button>
    {selected && <FullVideo item={selected} onClose={() => setSelected(null)} />}
  </section>;
}
