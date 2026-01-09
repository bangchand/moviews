import { GET, POST, DELETE } from "./api";
import { GuestSessionResponse, RequestTokenResponse, SessionResponse } from "@/types/auth";

export const createGuestSession = async () => {
  return await GET<GuestSessionResponse>("/authentication/guest_session/new");
};

export const createRequestToken = async () => {
  return await GET<RequestTokenResponse>("/authentication/token/new");
};

export const createSession = async (requestToken: string) => {
  return await POST<SessionResponse>("/authentication/session/new", {
    request_token: requestToken,
  });
};

export const deleteSession = async (sessionId: string) => {
  return await DELETE<{ success: boolean }>("/authentication/session", {
    session_id: sessionId,
  });
};
