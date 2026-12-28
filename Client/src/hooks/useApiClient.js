import { useAuth } from "@clerk/expo";
import { useMemo } from "react";

import { api } from "../api/axios";

export function useApiClient() {
  const { getToken } = useAuth();

  return useMemo(() => {
    const client = api.create();

    client.interceptors.request.use(async (config) => {
      const token = await getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });
    console.log(client);
    return client;
  }, [getToken]);
}
