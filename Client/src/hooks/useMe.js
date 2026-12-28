import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/expo";

import { useApiClient } from "./useApiClient";
import { getMe } from "../api/user.api";

export function useMe(enabled = true) {
  const { userId } = useAuth();
  const client = useApiClient();

  return useQuery({
    queryKey: ["me", userId],

    queryFn: () => getMe(client),

    enabled: enabled && !!userId,

    retry: 1,
  });
}
