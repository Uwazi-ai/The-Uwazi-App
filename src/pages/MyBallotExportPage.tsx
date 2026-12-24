import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "@/lib/router-compat";
import { Helmet } from "react-helmet-async";
import { Camera, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  useVoterProfile,
  useMyFullBallot,
  useBallotCandidates,
  useMyBallotSelections,
  useElectionAuthority,
  saveExportCache,
  readExportCache,
  ELECTION_LABEL,
  PARTY_LABEL,
  PartyKey,
} from "@/hooks/useMyBallot";
import { Capacitor } from "@capacitor/core";
import uwaziPinwheel from "@/assets/uwazi-pinwheel.png";

interface ExportPayload {
  city: string | null;
  county: string | null;
  state: string | null;
  party: PartyKey | null;
  rows: { title: string; kind: string; choice: string; undecided: boolean }[];
  authority: {
    display_name: string | null;
    phone: string | null;
    poll_hours: string | null;
  } | null;
  isKCMO: boolean;
  generatedAt: string;
}

export default function MyBallotExportPage() {
  const [params] = useSearchParams();
  const wantSave = params.get("action") === "save";
  const { data: profile } = useVoterProfile();
  const state = profile?.state_code || null;
  const party = (profile?.party_preference as PartyKey) || null;
  // Same verified, scope-matched list as My Ballot. General elections have no party choice.
  const { data: contests = [], isLoading: contestsLoading } = useMyFullBallot(state);
  const contestIds = useMemo(() => contests.map((c) => c.id), [contests]);
  const { data: candidates = [] } = useBallotCandidates(contestIds);
  const { data: selections = [] } = useMyBallotSelections();
  const { data: authority } = useElectionAuthority(profile);

  const [cached, setCached] = useState<{ savedAt: string; payload: ExportPayload } | null>(null);
  const [offline, setOffline] = useState(false);

  const paperRef = useRef<HTMLDivElement>(null);

  const isKCMO = ((profile?.city || "").toLowerCase().includes("kansas city")) && state === "MO";

  const payload: ExportPayload | null = useMemo(() => {
    if (!profile || !state || contests.length === 0) return null;
    const rows = contests.map((c) => {
      const sel = selections.find((s) => s.contest_id === c.id);
      let choice = "Still deciding";
      let undecided = true;
      if (c.contest_type === "candidate_race") {
        if (sel?.candidate_id) {
          const cand = candidates.find((cc) => cc.id === sel.candidate_id);
          choice = cand ? `${cand.name}${cand.party ? ` (${cand.party})` : ""}` : "Selected";
          undecided = false;
        }
      } else if (sel?.measure_vote === "yes") { choice = "Yes"; undecided = false; }
      else if (sel?.measure_vote === "no") { choice = "No"; undecided = false; }
      return {
        title: c.measure_title,
        kind: c.contest_type === "ballot_measure" ? "Measure" : "Race",
        choice,
        undecided,
      };
    });
    return {
      city: profile.city || null,
      county: profile.county_name || null,
      state,
      party,
      rows,
      authority: authority
        ? {
            display_name: authority.display_name || null,
            phone: authority.phone || null,
            poll_hours: authority.poll_hours || null,
          }
        : null,
      isKCMO,
      generatedAt: new Date().toISOString(),
    };
  }, [profile, state, party, contests, candidates, selections, authority, isKCMO]);

  // Cache on load; hydrate from cache when offline
  useEffect(() => {
    if (payload) saveExportCache(payload);
  }, [payload]);

  useEffect(() => {
    if (!payload && !navigator.onLine) {
      const c = readExportCache();
      if (c) {
        setCached(c);
        setOffline(true);
      }
    }
  }, [payload]);

  const active: ExportPayload | null = payload || cached?.payload || null;

  const handlePrint = () => {
    window.print();
  };

  const handleSaveImage = async () => {
    if (!paperRef.current) return;
    try {
      const html2canvasMod = await import("html2canvas-pro");
      const html2canvas = html2canvasMod.default;
      const canvas = await html2canvas(paperRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
      });
      const dataUrl = canvas.toDataURL("image/png");
      if (Capacitor.isNativePlatform()) {
        const { Filesystem, Directory } = await import("@capacitor/filesystem");
        const base64 = dataUrl.split(",")[1];
        const filename = `uwazi-ballot-${Date.now()}.png`;
        await Filesystem.writeFile({
          path: filename,
          data: base64!,
          directory: Directory.Documents,
        });
        toast.success("Saved to your device");
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `uwazi-ballot-${Date.now()}.png`;
        a.click();
        toast.success("Image saved to your downloads");
      }
    } catch (e) {
      console.error(e);
      toast.error("Couldn't save the image");
    }
  };

  useEffect(() => {
    if (wantSave && active) {
      const t = setTimeout(() => handleSaveImage(), 400);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
   return undefined; }, [wantSave, active]);

  if (!active && profile !== undefined && !contestsLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <p>No ballot notes to print yet.</p>
        <Button asChild variant="outline"><Link to="/app/my-ballot">Back to My Ballot</Link></Button>
      </div>
    );
  }

  if (!active) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="animate-pulse rounded-2xl h-40 bg-white/5" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 pb-24 md:pb-10">
      <Helmet><title>My Ballot Notes, UWAZI</title></Helmet>

      {/* Screen-only controls */}
      <div className="print:hidden mb-4 flex items-center justify-between gap-2 flex-wrap">
        <Link to="/app/my-ballot/review" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to review
        </Link>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-primary text-primary-foreground gap-2">
            <Printer className="h-4 w-4" /> Print
          </Button>
          <Button onClick={handleSaveImage} variant="outline" className="gap-2">
            <Camera className="h-4 w-4" /> Save image
          </Button>
        </div>
      </div>

      {offline && (
        <p className="print:hidden text-xs text-muted-foreground mb-3">
          Showing your saved ballot from {new Date(cached!.savedAt).toLocaleString()}.
        </p>
      )}

      {/* Paper */}
      <div ref={paperRef} className="ballot-paper">
        {/* Watermark */}
        <div className="ballot-watermark" aria-hidden="true">
          <img src={uwaziPinwheel} alt="" />
        </div>

        <header className="pb-4 border-b border-black/20 relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="ballot-title">MY PRACTICE BALLOT</h1>
              <div className="ballot-sub">
                {active.city ? `${active.city}, ` : ""}{active.state} ·{" "}
                {active.county ? `${active.county} · ` : ""}
                {active.party ? `${PARTY_LABEL[active.party]} ballot` : ""} · {ELECTION_LABEL}
              </div>
            </div>
            <div className="ballot-brand-lockup">
              <img src={uwaziPinwheel} alt="" className="ballot-brand-mark" />
              <span>UWAZI</span>
            </div>
          </div>
          <div className="ballot-banner">
            <span className="ballot-banner-title">Unofficial · For Personal Use Only</span>
            <span className="ballot-banner-sub">This is not an official ballot. Use it as a study guide, do not present it at your polling place.</span>
          </div>
        </header>

        <div className="py-2">
          {active.rows.map((r, i) => (
            <div key={i} className="ballot-row">
              <div className="ballot-row-kind">{r.kind}</div>
              <div className="ballot-row-title">{r.title}</div>
              <div className={"ballot-row-choice " + (r.undecided ? "undecided" : "")}>
                {r.undecided ? "◻ Still deciding" : `▣ ${r.choice}`}
              </div>
            </div>
          ))}
        </div>

        <footer className="pt-3 border-t border-black/20 space-y-1">
          {active.authority?.display_name && (
            <div className="ballot-footer-line">
              <strong>{active.authority.display_name}</strong>
              {active.authority.phone ? ` · ${active.authority.phone}` : ""}
            </div>
          )}
          {active.authority?.poll_hours && (
            <div className="ballot-footer-line">Poll hours: {active.authority.poll_hours}</div>
          )}
          {active.state === "MO" && (
            <div className="ballot-footer-line">Bring a valid photo ID.</div>
          )}
          {active.isKCMO && (
            <div className="ballot-footer-line">
              In Kansas City you may vote at any polling location if you use an electronic machine.
            </div>
          )}
          <div className="ballot-footer-line ballot-footer-note">
            These are personal notes. Please don't hand them out or show them to other voters inside the polling place.
          </div>
          <div className="ballot-footer-line ballot-footer-note">
            Generated {new Date(active.generatedAt).toLocaleDateString()}, UWAZI.
          </div>
        </footer>
      </div>

      <style>{`
        .ballot-paper {
          position: relative;
          background: #ffffff;
          color: #000000;
          padding: 0.5in;
          border-radius: 12px;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 11pt;
          line-height: 1.35;
          box-shadow: 0 1px 3px rgba(0,0,0,0.15);
          overflow: hidden;
        }
        .ballot-watermark {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 0;
        }
        .ballot-watermark img {
          width: 62%;
          max-width: 5.5in;
          opacity: 0.06;
          transform: rotate(-18deg);
        }
        .ballot-paper > *:not(.ballot-watermark) { position: relative; z-index: 1; }
        .ballot-title {
          font-family: Arial, Helvetica, sans-serif;
          font-weight: 900;
          letter-spacing: 0.08em;
          font-size: 18pt;
          margin: 0;
        }
        .ballot-brand-lockup {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: Arial, Helvetica, sans-serif;
          font-weight: 800;
          letter-spacing: 0.28em;
          font-size: 9pt;
          border: 1.5px solid #000;
          padding: 3px 8px;
        }
        .ballot-brand-mark { width: 14px; height: 14px; }
        .ballot-sub { font-size: 10pt; margin-top: 4px; }
        .ballot-banner {
          margin-top: 10px;
          border: 2px solid #b45309;
          background: #fff7ed;
          padding: 8px 12px;
          font-family: Arial, Helvetica, sans-serif;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ballot-banner-title {
          font-size: 10pt;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #7c2d12;
        }
        .ballot-banner-sub {
          font-size: 8.5pt;
          font-weight: 500;
          color: #7c2d12;
          font-family: Georgia, 'Times New Roman', serif;
          font-style: italic;
        }
        .ballot-row {
          padding: 8px 0;
          border-bottom: 1px dotted #666;
          page-break-inside: avoid;
        }
        .ballot-row-kind {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 7pt;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #555;
        }
        .ballot-row-title { font-weight: 700; font-size: 11pt; margin-top: 2px; }
        .ballot-row-choice { font-size: 11pt; margin-top: 2px; }
        .ballot-row-choice.undecided { font-style: italic; }
        .ballot-footer-line {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 9pt;
        }
        .ballot-footer-note { color: #555; font-style: italic; }

        @media print {
          @page { size: letter; margin: 0.5in; }
          html, body { background: #ffffff !important; color: #000000 !important; }
          body * { visibility: hidden !important; }
          .ballot-paper, .ballot-paper * { visibility: visible !important; }
          .ballot-paper {
            position: absolute; left: 0; top: 0; width: 100%;
            box-shadow: none; padding: 0; border-radius: 0;
          }
        }
      `}</style>
    </div>
  );
}
