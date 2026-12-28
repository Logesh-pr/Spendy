import { useQuery } from "@tanstack/react-query";

import { useApiClient } from "./useApiClient";
import { getMe } from "../api/user.api";

export function useMe(enabled = true) {
  const client = useApiClient();

  return useQuery({
    queryKey: ["me"],

    queryFn: () => getMe(client),

    enabled,

    retry: 1,
  });
}
