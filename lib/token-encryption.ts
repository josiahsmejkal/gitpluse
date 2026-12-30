import { createCipheriv, createDecipheriv, randomBytes } from "crypto";

function key() {
  const value = process.env.TOKEN_ENCRYPTION_KEY;
  if (!value) throw new Error("TOKEN_ENCRYPTION_KEY is not configured.");
  const decoded = /^[0-9a-f]{64}$/i.test(value)
    ? Buffer.from(value, "hex")
    : Buffer.from(value, "base64");
  if (decoded.length !== 32) throw new Error("TOKEN_ENCRYPTION_KEY must be 32 bytes.");
  return decoded;
}

export function encryptToken(token: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const encrypted = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return `${iv.toString("base64")}.${encrypted.toString("base64")}.${cipher.getAuthTag().toString("base64")}`;
}

export function decryptToken(value: string) {
  const [ivValue, encryptedValue, tagValue] = value.split(".");
  if (!ivValue || !encryptedValue || !tagValue) throw new Error("Encrypted token is invalid.");
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(ivValue, "base64"));
  decipher.setAuthTag(Buffer.from(tagValue, "base64"));
  return Buffer.concat([
    decipher.update(Buffer.from(encryptedValue, "base64")),
    decipher.final(),
  ]).toString("utf8");
}
