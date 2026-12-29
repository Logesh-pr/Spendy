import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useApiClient } from "./useApiClient";
import { getOnboarding, saveSalaryDetails } from "../../src/api/onboarding.api";
import { useRouter } from "expo-router";

export const useGetSalaryQuery = () => {
  const client = useApiClient();

  return useQuery({
    queryKey: ["onboarding"],
    queryFn: () => getOnboarding(client),
  });
};

export const useSaveSalaryQuery = () => {
  const client = useApiClient();
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (payload) => saveSalaryDetails(client, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["onboarding"],
      });

      router.replace("/(onboarding)/financialPosition");
    },
  });
};
