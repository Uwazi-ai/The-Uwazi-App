export type TourStep = { href: string | null; title: string; body: string };

export const TOUR_STEPS: TourStep[] = [
  { href: null, title: "Welcome to UWAZI", body: "This quick tour shows you around. It takes about a minute. You can skip it any time." },
  { href: "/app", title: "Home", body: "Your daily start. See your points, your next step and what is new in your city." },
  { href: "/app/learn", title: "Learn", body: "Short lessons and videos on how government works." },
  { href: "/app/vote", title: "Vote", body: "Check your registration, see who represents you and find your next election." },
  { href: "/app/ask", title: "Ask UWAZI", body: "Ask any question about your government, your ballot or your city. Answers are factual and nonpartisan." },
  { href: null, title: "Need help later?", body: "Open Help in the menu for how-to guides. You can replay this tour there too." },
];

const key = (userId: string) => `uwazi:tour-done:${userId}`;
export const tourDone = (userId: string) => { try { return localStorage.getItem(key(userId)) === "1"; } catch { return true; } };
export const markTourDone = (userId: string) => { try { localStorage.setItem(key(userId), "1"); } catch { /* storage blocked */ } };
export const REPLAY_EVENT = "uwazi:replay-tour";
export const replayTour = () => window.dispatchEvent(new Event(REPLAY_EVENT));
