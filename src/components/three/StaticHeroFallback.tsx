import Image from "next/image";
import { profile } from "@/content/profile";
import { withBasePath } from "@/lib/utils";

export function StaticHeroFallback() {
  return (
    <div className="relative flex w-full items-center justify-center py-4">
      <div className="animate-subtle-float relative w-full max-w-[340px] overflow-hidden rounded-3xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#131D33] via-[#0C1322] to-[#0B192C] p-5 shadow-[0_22px_48px_-18px_rgba(59,130,246,0.3)]">
        <div className="flex items-center justify-between pb-3">
          <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]" />
          <span className="font-mono-tech rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/15 px-2.5 py-0.5 text-[10px] text-[#93C5FD]">
            01 / 05
          </span>
        </div>

        <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#38BDF8] uppercase">
          IDENTITY // PORTRAIT
        </p>

        <div className="relative mt-2.5 aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#090D16]">
          <Image
            src={withBasePath(profile.profileImage)}
            alt={`${profile.fullName} portrait`}
            fill
            priority
            sizes="340px"
            className="scale-[1.12] object-cover object-[50%_44%]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090D16]/85 to-transparent" />
        </div>

        <div className="mt-3.5">
          <p className="font-display text-2xl font-bold tracking-tight text-[#F3F6FC]">
            {profile.brandMark}
          </p>
          <p className="mt-0.5 text-xs text-[#94A3B8]">
            Affan Mangi L · Telkom University &apos;25
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-[#94A3B8]/18 pt-2.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase">
          <span className="text-[#38BDF8]">STATUS: OPEN</span>
          <span className="text-[#F3F6FC]">BANDUNG, ID</span>
        </div>
      </div>
    </div>
  );
}
