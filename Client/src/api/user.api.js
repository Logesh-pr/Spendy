export const getMe = async (client) => {
  const { data } = await client.get("/auth/me");
  return data;
};
