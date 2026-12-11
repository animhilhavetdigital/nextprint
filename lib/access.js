import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const sessionName = "hdnp_editor";
const lifetime = 8 * 60 * 60;
const useLocalAdmin = () => process.env.NODE_ENV === "development" && process.env.CATALOG_LOCAL_ADMIN === "1";

function matches(left, right) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function signature(value, password) {
  return createHmac("sha256", password).update(value).digest("hex");
}

export async function hasEditorAccess() {
  if (useLocalAdmin()) return true;
  const password = process.env.CATALOG_ADMIN_PASSWORD;
  if (!password) return false;
  const token = (await cookies()).get(sessionName)?.value || "";
  const [expiry, seal] = token.split(".");
  return Boolean(seal && Number(expiry) > Date.now() && matches(seal, signature(expiry, password)));
}

export async function signIn(passwordAttempt) {
  const password = process.env.CATALOG_ADMIN_PASSWORD;
  if (!password || !matches(passwordAttempt, password)) return false;
  const expiry = String(Date.now() + lifetime * 1000);
  (await cookies()).set(sessionName, `${expiry}.${signature(expiry, password)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: lifetime
  });
  return true;
}
