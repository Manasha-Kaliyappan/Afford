import crypto from "crypto";

export function generateId(name, company) {
  return crypto.createHash("md5").update(name + company).digest("hex");
}

