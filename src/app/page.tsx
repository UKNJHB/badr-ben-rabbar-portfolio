import { headers } from "next/headers";
import { redirect } from "next/navigation";

/** Root URL → locale-prefixed URL, honouring the browser's language. */
export default async function RootPage() {
  const h = await headers();
  const al = (h.get("accept-language") ?? "").toLowerCase();
  redirect(/(^|[,;\s])fr\b/.test(al) ? "/fr" : "/en");
}
