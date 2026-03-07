"use client";

import { useCallback, useMemo, useState } from "react";
import { useSignIn } from "@clerk/nextjs";
import { OAuthStrategy } from "@clerk/shared/types";

type OAuthLoading = OAuthStrategy | null;

export function useHandleAuth() {
  const { signIn, errors } = useSignIn();
  const [oauthLoading, setOauthLoading] = useState<OAuthLoading>(null);

  const handleOAuth = useCallback(
    async (strategy: OAuthStrategy) => {
      if (!signIn) return;

      setOauthLoading(strategy);

      try {
        const { error } = await signIn.({
  strategy,
  redirectUrl: "/sso-callback",
  redirectUrlComplete: "/dashboard",
});
        if (error) {
          console.error(JSON.stringify(error, null, 2));
          return;
        }

        if (signIn.status === "needs_second_factor") {
          // handle MFA
        } else if (signIn.status === "needs_client_trust") {
          // handle client trust
        }
      } finally {
        setOauthLoading(null);
      }
    },
    [signIn]
  );

  return useMemo(
    () => ({ oauthLoading, errors, handleOAuth }),
    [oauthLoading, errors, handleOAuth]
  );
}