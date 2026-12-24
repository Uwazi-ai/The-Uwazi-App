import YourBallotCard from "@/components/ballot/YourBallotCard";
import { Link, useSearchParams } from "@/lib/router-compat";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, ExternalLink, MapPin, Phone, Vote } from "lucide-react";
import PrecinctFromAddress, { PRECINCT_SOURCE_LINE } from "@/components/voting/PrecinctFromAddress";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useVoterProfile, useElectionAuthority, useMyDistricts, lookupPrecinct, ELECTION_LABEL, ELECTION_DATE } from "@/hooks/useMyBallot";

const HOW: Record<string, string[]> = {
  MO: [
    "Bring a photo ID like a Missouri driver license, a passport, or a military ID. No photo ID means a provisional ballot.",
    "Vote at your assigned polling place on Election Day. Early voting sites are run by your county election office.",
    "Not sure where you are registered? Look yourself up before you go.",
  ],
  KS: [
    "Bring a photo ID like a Kansas driver license, a passport, or a student ID from a Kansas school.",
    "Vote at your assigned polling place on Election Day, or vote early at a county site.",
    "Not sure where you are registered? Look yourself up before you go.",
  ],
};

const card = "rounded-2xl border border-border bg-card p-5 md:p-6";

export default function VoterGuidePage() {
  const [params] = useSearchParams();
  const contestId = params.get("contest");
  const { data: profile } = useVoterProfile();
  const { data: authority } = useElectionAuthority(profile);
  const { data: districts } = useMyDistricts();
  const state = (profile?.state_code as string) || "MO";
  const pinfo = lookupPrecinct(profile?.precinct_id);
  const precinctKey = pinfo ? `${pinfo.ward}-${pinfo.precinct}` : null;
  // A KCEB precinct means Jackson County, even before districts resolve.
  const county = districts?.resolved?.["county"] || (precinctKey ? "29095" : null);

  const { data: guide, isLoading: gLoading } = useQuery({
    queryKey: ["voter-guide", state, county, precinctKey],
    queryFn: async () => {
      const db = supabase as any;
      const [dates, sites] = await Promise.all([
        db.from("voter_guide_dates").select("*").eq("state", state).eq("election_date", ELECTION_DATE).eq("verification_status", "verified").order("starts_on"),
        county
          ? db.from("voter_guide_sites").select("*").eq("county_fips", county).eq("election_date", ELECTION_DATE).eq("verification_status", "verified")
          : Promise.resolve({ data: [] }),
      ]);
      const all = (dates.data || []).filter((d: any) => !d.county_fips || d.county_fips === county);
      // A county row replaces the statewide row of the same kind.
      const byKind = new Map<string, any>();
      for (const d of all) if (!byKind.has(d.kind) || d.county_fips) byKind.set(d.kind, d);
      const list = (sites.data || []) as any[];
      return {
        dates: [...byKind.values()].sort((x, y) => x.starts_on.localeCompare(y.starts_on)),
        polling: list.find((x) => x.site_type === "polling" && x.precinct_key === precinctKey) || null,
        early: list.filter((x) => x.site_type === "early" || x.site_type === "dropbox"),
      };
    },
    enabled: !!profile,
  });
  const place = guide?.polling;
  const early = guide?.early || [];

  const { data: contest } = useQuery({
    queryKey: ["guide-contest", contestId],
    queryFn: async () => {
      const { data } = await supabase.from("ballot_contests").select("id, measure_title, source_name, source_url").eq("id", contestId!).eq("verification_status", "verified").maybeSingle();
      return data;
    },
    enabled: !!contestId,
  });

  const lookup = authority?.lookup_url || (state === "KS" ? "https://myvoteinfo.voteks.org/voterview/" : "https://s1.sos.mo.gov/elections/voterlookup/");

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 pb-24 md:pb-10 space-y-5 overflow-x-hidden">
      <Helmet><title>Voter guide | UWAZI</title></Helmet>

      <Link to="/app/my-ballot" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> My Ballot
      </Link>

      <header>
        <p className="text-xs tracking-widest uppercase text-muted-foreground">Voter guide</p>
        <h1 className="font-heading text-3xl md:text-4xl mt-1 text-foreground">How to vote on November 3</h1>
        <p className="text-sm text-muted-foreground mt-2">{ELECTION_LABEL}. Every date and place here comes from an official source. Your election office has the final word.</p>
      </header>

      <YourBallotCard state={profile?.state_code as string | null} zip={profile?.zip_code} />

      {contest && (
        <div className={card}>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">On your ballot</p>
          <h2 className="font-heading text-lg text-foreground mt-1">{contest.measure_title}</h2>
          {contest.source_url && (
            <a href={contest.source_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline">
              Official source{contest.source_name ? `: ${contest.source_name}` : ""} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}

      <section className={card}>
        <h2 className="font-heading text-lg text-foreground flex items-center gap-2"><CalendarDays className="h-5 w-5 text-primary" /> Key dates</h2>
        {gLoading ? (
          <div className="mt-4 h-24 animate-pulse rounded-xl bg-muted" />
        ) : guide?.dates.length ? (
          <ol className="mt-4 space-y-3">
            {guide.dates.map((d: any) => (
              <li key={d.id} className="flex gap-4">
                <span className="font-heading text-primary w-20 shrink-0">{fmt(d.starts_on)}{d.ends_on ? ` to ${fmt(d.ends_on)}` : ""}</span>
                <span>
                  <span className="block text-sm font-medium text-foreground">{d.label}</span>
                  {d.note && <span className="block text-xs text-muted-foreground">{d.note}</span>}
                  {d.source_url && <a href={d.source_url} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground underline">{d.source_name || "Source"}</a>}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">We have not confirmed the dates for your area yet. Your election office has the official calendar.</p>
        )}
      </section>

      <section className={card}>
        <h2 className="font-heading text-lg text-foreground flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> Where to vote</h2>
        {state === "MO" && <Button asChild variant="outline" className="mt-3"><Link to={`/rides/map${precinctKey ? `?precinct=${precinctKey}` : ""}`}><MapPin className="mr-2 h-4 w-4" /> KCEB Election Day map</Link></Button>}
        {place ? (
          <p className="text-sm text-foreground mt-3"><strong>{place.name}</strong><br />{place.address}{place.room ? `. ${place.room}` : ""}{place.hours ? <span className="block text-xs text-muted-foreground mt-1">{place.hours} on Election Day</span> : null}</p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mt-3">Your polling place is listed in your voter record.</p>
            <div className="mt-3"><PrecinctFromAddress /></div>
          </>
        )}
        {place && pinfo && (
          <p className="mt-2 text-xs text-muted-foreground">
            Ward {pinfo.ward}, Precinct {pinfo.precinct}.{(profile as any)?.precinct_source === "kceb_map" ? ` ${PRECINCT_SOURCE_LINE}.` : ""}
          </p>
        )}
        {early.length > 0 && (
          <div className="mt-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Early voting sites</p>
            <ul className="mt-2 space-y-2">
              {early.map((s: any) => (
                <li key={s.id} className="text-sm">
                  <span className="text-foreground">{s.name}</span>
                  <span className="block text-xs text-muted-foreground">{s.address}{s.hours ? `. ${s.hours}` : ""}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <a href={lookup} target="_blank" rel="noreferrer"><Button variant="outline" className="mt-4">Look up my voter record <ExternalLink className="h-4 w-4 ml-1" /></Button></a>
      </section>

      <section className={card}>
        <h2 className="font-heading text-lg text-foreground flex items-center gap-2"><Vote className="h-5 w-5 text-primary" /> How to vote</h2>
        <ul className="mt-3 space-y-2 list-disc pl-5 text-sm text-foreground/90">
          {(HOW[state] || HOW["MO"])!.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </section>

      {authority && (
        <section className={card}>
          <h2 className="font-heading text-lg text-foreground">{authority.display_name}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {authority.phone && <a href={`tel:${authority.phone}`}><Button variant="outline"><Phone className="h-4 w-4 mr-1" /> {authority.phone}</Button></a>}
            {authority.website && <a href={authority.website} target="_blank" rel="noreferrer"><Button variant="outline">Website <ExternalLink className="h-4 w-4 ml-1" /></Button></a>}
          </div>
        </section>
      )}

      <Link to="/app/my-ballot" className="block"><Button className="w-full">Back to my ballot</Button></Link>
    </div>
  );
}

function fmt(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
