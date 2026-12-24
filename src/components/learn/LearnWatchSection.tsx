import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { WatchAndLearn, type HomeVideo } from "@/components/home/HomeVideos";
import { episodeToVideo, type EpisodeRow } from "@/lib/videoLibrary";

const db = supabase as any;

/** Watch row shown on Learn while the Watch tab is hidden. Same playable-episode rule as Home. */
export function LearnWatchSection() {
  const { user } = useAuth();
  const [videos, setVideos] = useState<HomeVideo[]>([]);
  const [allowCellular, setAllowCellular] = useState(false);
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const [shows, prefs, plusRes, freeRes] = await Promise.all([
        db.rpc("list_published_episodes"),
        db.from("user_preferences").select("autoplay_on_cellular").eq("user_id", user.id).maybeSingle(),
        db.rpc("is_plus", { _user_id: user.id }),
        db.rpc("free_episode_ids"),
      ]);
      if (cancelled) return;
      const freeSet = new Set<string>(((freeRes.data ?? []) as any[]).map((r) => (typeof r === "string" ? r : r?.id ?? r?.free_episode_ids)));
      setVideos(((shows.data ?? []) as (EpisodeRow & { playable?: boolean | undefined })[])
        .filter((e) => e.video_url && (e.playable || plusRes.data === true || e.is_free || freeSet.has(e.id)))
        .map(episodeToVideo));
      setAllowCellular(prefs.data?.autoplay_on_cellular ?? false);
    })();
    return () => { cancelled = true; };
  }, [user]);
  if (!videos.length) return null;
  return (
    <section aria-label="Watch" className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl text-foreground">Watch</h2>
        <Link to="/app/watch" className="text-xs font-medium text-primary hover:underline">All episodes</Link>
      </div>
      <WatchAndLearn videos={videos} topIssues={[]} allowCellular={allowCellular} />
    </section>
  );
}
