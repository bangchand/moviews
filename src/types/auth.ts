export type GuestSessionResponse = {
  success: boolean;
  guest_session_id: string;
  expires_at: string;
};

export type RequestTokenResponse = {
  success: boolean;
  expires_at: string;
  request_token: string;
};

export type SessionResponse = {
  success: boolean;
  session_id: string;
};
