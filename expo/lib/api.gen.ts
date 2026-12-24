// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface GetMeOutput {
  displayName: string | null;
  stateCode: string | null;
}
/** The signed-in person's display name and state. No address or contact details. */
export function getMe(): Promise<GetMeOutput> {
  return api.get<GetMeOutput>(`/api/public/me`);
}

export interface GetWebLinksOutput {
  rides: string;
  ask: string;
  learn: string;
  ballot: string;
  signIn: string;
  signUp: string;
  forgotPassword: string;
  privacy: string;
  terms: string;
}
/** Links to UWAZI pages a person opens in the browser. */
export function getWebLinks(): Promise<GetWebLinksOutput> {
  return api.get<GetWebLinksOutput>(`/api/public/web-links`);
}

export interface ListRightsCardsOutput {
  cards: {
    key: string;
    stateCode: string | null;
    sortOrder: number;
    large: boolean;
    color: string;
    tag: string;
    title: string;
    blurb: string;
    detail: string;
    source: string;
  }[];
}
/** Reviewed voter rights cards. Public, no rider or user data. */
export function listRightsCards(): Promise<ListRightsCardsOutput> {
  return api.get<ListRightsCardsOutput>(`/api/public/rights-cards`);
}

export interface ListStateVoterLinksOutput {
  states: {
    code: string;
    name: string;
    websiteUrl: string | null;
    checkUrl: string | null;
    sampleBallotUrl: string | null;
    phone: string | null;
  }[];
}
/** Official state election office links. Public. */
export function listStateVoterLinks(): Promise<ListStateVoterLinksOutput> {
  return api.get<ListStateVoterLinksOutput>(`/api/public/state-voter-links`);
}
