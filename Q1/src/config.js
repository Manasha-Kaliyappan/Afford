
import dotenv from "dotenv";
dotenv.config();

export const config = {
  baseUrl: process.env.TEST_BASE,
  companyName: process.env.COMPANY_NAME,
  ownerName: process.env.OWNER_NAME,
  rollNo: process.env.ROLL_NO,
  ownerEmail: process.env.OWNER_EMAIL,
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
};
