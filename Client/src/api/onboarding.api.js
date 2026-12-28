export const getOnboarding = async (client) => {
  const { data } = await client.get("/onboarding");
  return data;
};

export const saveSalaryDetails = async (client, payload) => {
  const { data } = await client.patch("/onboarding/step-1", payload);
  return data;
};

export const saveFinancialPosition = async (client, payload) => {
  const { data } = await client.patch("/onboarding/step-2", payload);
  return data;
};

export const completeOnboarding = async (client) => {
  const { data } = await client.post("onboarding/complete");
  return data;
};
