export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  accountType: "HOMEOWNER" | "INSTALLATION_COMPANY" | "ADMIN";
  companyName: string | null;
  companyApprovalStatus: "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED" | null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new ApiError(
        "Cannot reach SunCom account service. Start PostgreSQL and the API, then try again.",
        0,
      );
    }
    throw error;
  }

  const responseText = response.status === 204 ? "" : await response.text();
  let payload: { message?: string | string[] } = {};
  if (responseText) {
    try {
      payload = JSON.parse(responseText) as { message?: string | string[] };
    } catch {
      throw new ApiError("The server returned an invalid response.", response.status);
    }
  }

  if (!response.ok) {
    const message = Array.isArray(payload.message)
      ? payload.message.join(" ")
      : payload.message ?? `Request failed (${response.status}).`;
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

export async function getCurrentUser(): Promise<AuthUser> {
  const result = await apiRequest<{ user: AuthUser }>("/auth/me");
  return result.user;
}

export function dashboardPath(user: AuthUser): string {
  if (user.accountType === "HOMEOWNER") return "/homeowner";
  if (user.accountType === "ADMIN") return "/admin";
  return user.companyApprovalStatus === "APPROVED" ? "/company" : "/pending-approval";
}
