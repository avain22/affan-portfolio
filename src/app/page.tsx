import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";
import { withBasePath } from "@/lib/utils";

export default function RootPage() {
  if (process.env.STATIC_EXPORT === "true") {
    const target = `${withBasePath(`/${defaultLocale}`)}/`;
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#090D16] px-6 text-center text-[#F3F6FC]">
        <meta httpEquiv="refresh" content={`0;url=${target}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.location.replace(${JSON.stringify(target)});`,
          }}
        />
        <p className="font-mono-tech text-xs tracking-[0.2em] text-[#38BDF8] uppercase">
          AFFAN. {"//"} REDIRECTING
        </p>
        <a
          href={target}
          className="mt-4 rounded-full border border-[#38BDF8]/35 bg-[#101727] px-5 py-2.5 text-sm text-[#F3F6FC] transition-colors hover:border-[#3B82F6]"
        >
          Continue to Portfolio →
        </a>
      </main>
    );
  }

  redirect(`/${defaultLocale}`);
}
