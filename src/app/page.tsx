import LocaleLayout from "@/app/[locale]/layout";
import Home from "@/app/[locale]/page";

/** Render the primary English portfolio directly at / with HTTP 200 so iframe previews never stall on redirects. */
export default async function RootPage() {
  const params = Promise.resolve({ locale: "en" });
  return (
    <LocaleLayout params={params}>
      <Home params={params} />
    </LocaleLayout>
  );
}
