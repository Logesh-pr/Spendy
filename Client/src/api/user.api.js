export const getMe = async (client) => {
  const { data } = await client.get("/me");
  return data;
};
