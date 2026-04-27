import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { Identity } from "@icp-sdk/core/agent";

export interface AuthState {
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoggingIn: boolean;
  principal: string | null;
  identity: Identity | undefined;
  login: () => void;
  logout: () => void;
}

export function useAuth(): AuthState {
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
    login,
    clear,
  } = useInternetIdentity();

  const principal = identity ? identity.getPrincipal().toText() : null;

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    principal,
    identity,
    login,
    logout: clear,
  };
}
