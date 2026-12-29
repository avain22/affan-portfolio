import Image from "next/image";
import { profile } from "@/content/profile";
import { withBasePath } from "@/lib/utils";

export function StaticHeroFallback() {
  return (
    <div className="relative flex w-full items-center justify-center py-4">
      <div className="animate-subtle-float relative w-full max-w-[340px] overflow-hidden rounded-3xl border border-[#B8CDE0]/24 bg-gradient-to-br from-[#141E30] via-[#223752] to-[#35577D] p-5 shadow-[0_22px_44px_-18px_rgba(6,10,18,0.65)]">
        <div className="flex items-center justify-between pb-3">
          <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#141E30] to-[#8FAECA]" />
          <span className="font-mono-tech rounded-full border border-[#B8CDE0]/28 bg-[#141E30]/55 px-2.5 py-0.5 text-[10px] text-[#DCE6F2]">
            01 / 05
          </span>
        </div>

        <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#B8CDE0] uppercase">
          IDENTITY // PORTRAIT
        </p>

        <div className="relative mt-2.5 aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-[#B8CDE0]/22 bg-[#141E30]">
          <Image
            src={withBasePath(profile.profileImage)}
            alt={`${profile.fullName} portrait`}
            fill
            priority
            sizes="340px"
            className="scale-[1.12] object-cover object-[50%_44%]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141E30]/85 to-transparent" />
        </div>

        <div className="mt-3.5">
          <p className="font-display text-2xl font-bold tracking-tight text-[#EDF2F7]">
            {profile.brandMark}
          </p>
          <p className="mt-0.5 text-xs text-[#96A8BC]">
            Affan Mangi L · Telkom University &apos;25
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-[#B8CDE0]/18 pt-2.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase">
          <span className="text-[#B8CDE0]">STATUS: OPEN</span>
          <span className="text-[#EDF2F7]">BANDUNG, ID</span>
        </div>
      </div>
    </div>
  );
}
