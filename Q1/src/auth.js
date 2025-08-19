import axios from "axios";
import { config } from "./config.js";

let tokenCache = null;

export async function getAuthToken() {
  if (tokenCache) return tokenCache;

  const res = await axios.post(`${config.baseUrl}/auth`, {
    companyName: config.companyName,
    clientID: config.clientId,
    clientSecret: config.clientSecret,
    ownerName: config.ownerName,
    ownerEmail: config.ownerEmail,
    rollNo: config.rollNo,
  });

  tokenCache = res.data.access_token;
  setTimeout(() => (tokenCache = null), 5 * 60 * 1000); // reset after 5 min
  return tokenCache;
}

