import type { TablesUpdate } from "@/integrations/supabase/types";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { fmtDay, fmtHour, fmtPhone, telHref } from "@/components/rides/RidesUI";
import { ZtripTextButton } from "./ZtripTextButton";
import { EmailReminderAction } from "./EmailReminderAction";
import { ZtripEmailed } from './ZtripEmailed';
import { homeMessage, singleMessage, updateMessage, zState } from "./ztripText";
import { NEED_LABELS, type Ride, type RideEvent, type Settings, stageLabel } from "./deskLib";

type Option = { id: string; name: string; address: string; extra?: string | undefined };

const btn = "w-full rounded-xl py-3 font-semibold disabled:opacity-40";
const green = `${btn} bg-[hsl(var(--rides-green))] text-[hsl(var(--rides-bg))]`;
const ghost = `${btn} border border-[hsl(var(--rides-ink)/0.25)]`;

export function RideDrawer({ ride, settings, fundedBooked, onClose }: { ride: Ride; settings: Settings; fundedBooked: number; onClose: () => void }) {
  const { user } = useAuth();
  const [events, setEvents] = useState<RideEvent[]>([]);
  const [ztrip, setZtrip] = useState(ride.ztrip_confirmation ?? "");
  const [driver, setDriver] = useState(ride.driver_name ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [options, setOptions] = useState<Option[] | null>(null);
  const [search, setSearch] = useState("");
  const [pick, setPick] = useState<string | null>(null);
  const isElection = ride.ride_day === settings.election_day;
  const hour = Number(ride.pickup_time.slice(0, 2));

  const loadEvents = () =>
    supabase.from("ride_events").select("*").eq("request_id", ride.id).order("created_at").then(({ data }) => setEvents(data ?? []));

  useEffect(() => {
    loadEvents();
    const ch = supabase
      .channel(`ride-events-${ride.id}-${Math.random().toString(36).slice(2, 8)}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "ride_events", filter: `request_id=eq.${ride.id}` }, loadEvents)
      .subscribe();
    return () => { supabase.removeChannel(ch); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ride.id]);

  // Destination options valid for this day and hour.
  useEffect(() => {
    if (!ride.needs_destination && ride.destination_site_id) return;
    let live = true;
    (async () => {
      if (!isElection) {
        const { data } = await supabase
          .from("ride_site_hours")
          .select("open_time,close_time,voter_guide_sites!inner(id,name,address,site_type,verification_status)")
          .eq("open_date", ride.ride_day)
          .eq("voter_guide_sites.site_type", "early")
          .eq("voter_guide_sites.verification_status", "verified");
        const at = `${ride.pickup_time.slice(0, 5)}:00`;
        const after = `${String(hour + 1).padStart(2, "0")}:${ride.pickup_time.slice(3, 5)}:00`;
        const list = (data ?? [])
          .filter((r) => r.open_time <= at && r.close_time >= after)
          .map((r) => {
            const s = r.voter_guide_sites as unknown as Option;
            return { id: s.id, name: s.name, address: s.address, extra: `Open ${fmtHour(r.open_time)} to ${fmtHour(r.close_time)}` };
          })
          .sort((a, b) => a.name.localeCompare(b.name));
        if (live) setOptions(list);
      } else {
        const q = search.trim();
        if (q.length < 2) return live && setOptions([]);
        let query = supabase
          .from("voter_guide_sites")
          .select("id,name,address,precinct_key")
          .eq("site_type", "polling")
          .eq("verification_status", "verified")
          .eq("election_date", settings.election_day)
          .limit(25);
        const m = q.match(/^(\d{1,3})\s*[-\s/]\s*(\d{1,3})$/);
        query = m ? query.eq("precinct_key", `${Number(m[1])}-${Number(m[2])}`) : query.ilike("name", `%${q.replace(/[%_]/g, "")}%`);
        const { data } = await query;
        if (live) setOptions((data ?? []).map((s) => ({ id: s.id, name: s.name, address: s.address, extra: s.precinct_key ? `Ward and precinct ${s.precinct_key}` : undefined })));
      }
    })();
    return () => { live = false; };
  }, [ride.id, ride.needs_destination, ride.destination_site_id, isElection, search, hour, ride.ride_day, settings.election_day]);

  const log = (event_type: string, note: string) =>
    supabase.from("ride_events").insert({ request_id: ride.id, event_type, note, ...(user?.id ? { actor: user.id } : {}) });

  const run = async (fn: () => PromiseLike<{ error: unknown } | void>) => {
    setBusy(true);
    setErr(null);
    const r = await fn();
    setBusy(false);
    if (r && r.error) setErr("That did not save. Please try again.");
  };

  const update = (patch: Partial<Ride>) => supabase.from("ride_requests").update(patch as TablesUpdate<"ride_requests">).eq("id", ride.id);
  const text = (kind: string) => supabase.functions.invoke("send-ride-text", { body: { ride_id: ride.id, kind } });

  const assign = () =>
    run(async () => {
      const opt = options?.find((o) => o.id === pick);
      if (!opt) return;
      const r = await update({ destination_site_id: opt.id, needs_destination: false });
      if (!r.error) { await log("destination_assigned", opt.name); await text("destination_assigned"); }
      setPick(null);
      return r;
    });

  const markBooked = () =>
    run(async () => {
      const z = ztrip.trim() || null;
      const r = await update({ status: "booked", ztrip_confirmation: z, trip_stage: 0 });
      if (!r.error && z) await log("ztrip_number", `zTrip ${z}`);
      if (!r.error) await text("booked");
      return r;
    });

  const stage = (trip_stage: number, note: string, status?: string) =>
    run(async () => {
      const r = await update(status ? { status, trip_stage } : { trip_stage });
      if (!r.error) await log("trip_stage", note);
      if (!r.error && trip_stage === 1) await text("driver_on_way");
      if (!r.error && trip_stage === 5) await text("ride_home_sent");
      return r;
    });

  const pickupConfirmed = events.some((e) => e.event_type === "pickup_confirmed");
  const confirmPickup = () =>
    run(async () => {
      const r = await log("pickup_confirmed", "Driver confirmed pickup");
      if (!r.error) await text("pickup_confirmed");
      return r;
    });

  const [copied, setCopied] = useState(false);
  const riderLink = `${window.location.origin}/rides/card/${ride.ride_code}?t=${encodeURIComponent(ride.card_token)}`;
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(riderLink); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setErr("Copy did not work. Select the link below."); }
  };

  // Budget covers scheduled blocks; seats per wave are enforced on the server.
  const atCap = fundedBooked < 0;
  const statusText: Record<string, string> = { requested: "New request", booked: stageLabel(ride) ?? "Booked with zTrip", riding: stageLabel(ride) ?? "On the way", completed: "Completed", referred: "Referred to RideKC", cancelled: "Cancelled" };

  return (
    <div className="space-y-5 pb-8 text-[hsl(var(--rides-ink))]">
      <div>
        <p className="text-xs uppercase tracking-widest text-[hsl(var(--rides-ink)/0.6)]">{ride.ride_code}. {statusText[ride.status] ?? ride.status}</p>
        <h2 className="font-heading text-2xl">{ride.first_name_last_initial}</h2>
        <p className="text-lg">{fmtDay(ride.ride_day)}, {fmtHour(ride.pickup_time)} pickup</p>
        <ZtripEmailed events={events} rideId={ride.id} />
      </div>

      <dl className="space-y-3 text-sm">
        <Row k="Phone"><a className="underline" href={telHref(ride.phone)}>{fmtPhone(ride.phone)}</a>{ride.texts_ok ? ". Texts on" : ". No texts"}</Row>
        {ride.email && <Row k="Email"><span className="break-all">{ride.email}</span></Row>}
        <Row k="Pickup">{ride.pickup_address}, {ride.zip}</Row>
        <Row k="Voting place">
          {ride.site && !ride.needs_destination ? (
            <>{ride.site.name}<br />{ride.site.address}{ride.site.hours && <><br /><span className="text-[hsl(var(--rides-ink)/0.65)]">{ride.site.hours}</span></>}</>
          ) : <span className="text-[hsl(var(--rides-amber))]">Needs voting place</span>}
        </Row>
        <Row k="Trip">{ride.round_trip ? "Round trip" : "One way"}. {ride.source === "phone" ? "Phone" : "Web"} request</Row>
        {ride.needs.length > 0 && <Row k="Needs">{ride.needs.map((n) => NEED_LABELS[n] ?? n).join(", ")}</Row>}
        {ride.ztrip_confirmation && <Row k="zTrip number">{ride.ztrip_confirmation}</Row>}
      </dl>
      <EmailReminderAction ride={{ id: ride.id, ride_day: ride.ride_day, status: ride.status, hasEmail: Boolean(ride.email) }}
        sent={events.some(e => e.event_type === 'rider_email_sent' && e.note === 'reminder')} onChanged={loadEvents} />
      {(() => { const st = zState(ride, events); return ["requested", "booked"].includes(ride.status) || st === "update"
        ? <ZtripTextButton rides={[ride]} message={st === "update" ? updateMessage(ride) : singleMessage(ride)} update={st === "update"} phone={settings.ztrip_text_phone} onMarked={loadEvents} /> : null; })()}
      {ride.round_trip && ride.trip_stage === 5 && ride.status === "riding" && (
        <div className="space-y-2"><p className="text-sm font-semibold">Ride home ready</p><ZtripTextButton rides={[ride]} message={homeMessage([ride])} eventType="ride_home_texted" phone={settings.ztrip_text_phone} onMarked={loadEvents} /></div>
      )}

      {(ride.needs_destination || !ride.destination_site_id) && !["completed", "cancelled", "referred"].includes(ride.status) && (
        <section className="space-y-2 rounded-2xl border border-[hsl(var(--rides-amber)/0.5)] p-4">
          <h3 className="font-semibold">Assign voting place</h3>
          {isElection && (
            <input className="rides-input" placeholder="Ward and precinct like 12-3, or a name" value={search} onChange={(e) => setSearch(e.target.value)} />
          )}
          {options === null ? <p className="text-sm">Loading places.</p> : options.length === 0 ? (
            <p className="text-sm text-[hsl(var(--rides-ink)/0.7)]">{isElection ? "Type a ward and precinct or a name." : "No early site is open at this hour. Change the pickup with the rider."}</p>
          ) : (
            <div className="max-h-64 space-y-2 overflow-y-auto">
              {options.map((o) => (
                <label key={o.id} className={`flex cursor-pointer gap-3 rounded-xl border p-3 text-sm ${pick === o.id ? "border-[hsl(var(--rides-green))]" : "border-[hsl(var(--rides-ink)/0.2)]"}`}>
                  <input type="radio" name="dest" checked={pick === o.id} onChange={() => setPick(o.id)} className="mt-1 accent-[hsl(var(--rides-green))]" />
                  <span><b>{o.name}</b><br />{o.address}{o.extra && <><br /><span className="text-[hsl(var(--rides-ink)/0.65)]">{o.extra}</span></>}</span>
                </label>
              ))}
            </div>
          )}
          <button className={green} disabled={!pick || busy} onClick={assign}>Save voting place</button>
        </section>
      )}

      <section className="space-y-3">
        {ride.status === "requested" && (
          atCap ? (
            <button className={green} disabled={busy} onClick={() => run(async () => { const r = await update({ status: "referred" }); if (!r.error) await text("referred"); return r; })}>Funded rides are full. Send RideKC info</button>
          ) : (
            <>
              <input className="rides-input" placeholder="zTrip number, optional" value={ztrip} onChange={(e) => setZtrip(e.target.value)} maxLength={40} />
              <button className={green} disabled={busy} onClick={markBooked}>Mark booked</button>
            </>
          )
        )}
        {ride.status === "booked" && ride.trip_stage === 0 && !pickupConfirmed && (
          <div className="space-y-2 rounded-2xl border border-[hsl(var(--rides-green)/0.5)] p-4">
            <h3 className="font-semibold">Confirm pickup</h3>
            <p className="text-sm text-[hsl(var(--rides-ink)/0.7)]">Tap this once zTrip tells you the driver accepted the pickup. {settings.sms_live?'The rider gets a final text.':'Call the rider to confirm. Their ride card shows updates.'}</p>
            <button className={green} disabled={busy} onClick={confirmPickup}>Driver confirmed pickup</button>
          </div>
        )}
        {ride.status === "booked" && ride.trip_stage === 0 && pickupConfirmed && <p className="text-sm text-[hsl(var(--rides-green))]">Pickup confirmed ✓</p>}
        {ride.status === "booked" && ride.trip_stage === 0 && <button className={pickupConfirmed ? green : ghost} disabled={busy} onClick={() => stage(1, "Driver on the way")}>Driver on the way</button>}
        {ride.status === "booked" && ride.trip_stage === 1 && <button className={green} disabled={busy} onClick={() => stage(2, "Driver is here")}>Driver is here</button>}
        {ride.status === "booked" && <button className={ride.trip_stage === 2 ? green : ghost} disabled={busy} onClick={() => stage(3, "Picked up", "riding")}>Mark picked up</button>}
        {ride.status === "riding" && ride.trip_stage < 4 && <button className={green} disabled={busy} onClick={() => stage(4, "Dropped at voting place")}>Dropped at voting place</button>}
        {ride.status === "riding" && ride.trip_stage === 4 && ride.round_trip && (
          <button className={green} disabled={busy} onClick={() => stage(5, "Ride home sent")}>Send ride home</button>
        )}
        {ride.status === "riding" && ride.trip_stage === 5 && (
          <button className={green} disabled={busy} onClick={() => stage(6, "Picked up for ride home")}>Picked up for ride home</button>
        )}
        {ride.status === "riding" && (ride.trip_stage >= 6 || (ride.trip_stage >= 4 && !ride.round_trip)) && (
          <button className={green} disabled={busy} onClick={() => stage(ride.round_trip ? 7 : 4, "Trip complete", "completed")}>Mark trip complete</button>
        )}
        {ride.status === "requested" && (
          confirmCancel ? (
            <div className="space-y-2 rounded-xl border border-[hsl(var(--rides-ink)/0.25)] p-3">
              <p className="text-sm">Cancel this ride? The rider keeps their code but no driver comes.</p>
              <div className="flex gap-2">
                <button className={ghost} onClick={() => setConfirmCancel(false)}>Keep it</button>
                <button className={`${btn} bg-[hsl(var(--rides-amber))] text-[hsl(var(--rides-bg))]`} disabled={busy} onClick={() => run(async () => { const r = await update({ status: "cancelled" }); if (!r.error) await text("cancelled"); return r; })}>Yes, cancel</button>
              </div>
            </div>
          ) : <button className={ghost} onClick={() => setConfirmCancel(true)}>Cancel request</button>
        )}
        {err && <p className="text-sm text-[hsl(var(--rides-amber))]">{err}</p>}
      </section>

      <section className="space-y-2">
        <label htmlFor="driver-name" className="block text-sm font-semibold">Driver</label>
        <div className="flex gap-2">
          <input id="driver-name" value={driver} onChange={(e) => setDriver(e.target.value)} maxLength={80} placeholder="Driver name or car number"
            className="min-h-[44px] flex-1 rounded-xl border border-[hsl(var(--rides-ink)/0.25)] bg-transparent px-3" />
          <button className="rounded-xl bg-[hsl(var(--rides-green))] px-4 font-semibold text-[hsl(var(--rides-bg))] disabled:opacity-40" disabled={busy || driver.trim() === (ride.driver_name ?? "")}
            onClick={() => run(async () => { const d = driver.trim() || null; const r = await update({ driver_name: d }); if (!r.error) await log("driver_assigned", d ? `Driver ${d}` : "Driver cleared"); return r; })}>Save</button>
        </div>
        <p className="text-xs text-[hsl(var(--rides-ink)/0.55)]">Only coordinators see this. Riders never do.</p>
      </section>

      <section className="space-y-2">
        {settings.sms_live && ride.texts_ok && <button className={ghost} disabled={busy} onClick={() => run(() => text("request_received"))}>Text rider link</button>}
        <button className={ghost} onClick={copyLink}>{copied ? "Rider link copied" : "Copy rider link"}</button>
        <p className="break-all text-xs text-[hsl(var(--rides-ink)/0.55)]">{riderLink}</p>
        {ride.quiz_finished_at && <p className="text-sm">Rights quiz {Number(ride.quiz_score)}/8</p>}
      </section>

      <section>
        <h3 className="mb-2 font-semibold">Trip log</h3>
        <ol className="space-y-2 border-l border-[hsl(var(--rides-ink)/0.2)] pl-4 text-sm">
          {events.map((e) => (
            <li key={e.id}>
              <span className="text-[hsl(var(--rides-ink)/0.55)]">{new Date(e.created_at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}. </span>
              {e.event_type === "texted" ? <>Text sent: {TEXT_NAMES[e.note ?? ""] ?? e.note} <span className="text-[hsl(var(--rides-green))]">✓</span></>
                : e.event_type === "texted_failed" ? <>{TEXT_NAMES[(e.note ?? "").split(".")[0]!] ?? "Text"}. <span className="rounded bg-destructive px-1.5 py-0.5 text-xs font-semibold text-destructive-foreground">Text failed</span> <span className="text-[hsl(var(--rides-ink)/0.55)]">{(e.note ?? "").split(". ").slice(1).join(". ")}</span></>
                : e.event_type === "text_skipped" ? "Text not sent. Rider opted out"
                : e.event_type === "status_change" ? `Status ${e.from_status} to ${e.to_status}` : e.note ?? e.event_type}
            </li>
          ))}
          {events.length === 0 && <li>No events yet.</li>}
        </ol>
      </section>
      <button className={ghost} onClick={onClose}>Close</button>
    </div>
  );
}

const TEXT_NAMES: Record<string, string> = {
  request_received: "Request received", referred: "RideKC info", booked: "Ride booked", reminder: "Reminder",
  destination_assigned: "Voting place", ride_home_sent: "Ride home", cancelled: "Cancelled", pickup_confirmed: "Pickup confirmed", driver_on_way: "Driver on the way", rights_card: "Rights card",
};

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-2">
      <dt className="text-[hsl(var(--rides-ink)/0.6)]">{k}</dt>
      <dd>{children}</dd>
    </div>
  );
}
