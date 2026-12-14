/** Use for concept images, not verified documentary photographs. */
export function ProgramImageLabel({landscape=false}:{landscape?:boolean}) {
  return <span className="absolute bottom-3 left-3 z-10 max-w-[calc(100%-1.5rem)] rounded-md bg-black/80 px-2.5 py-1.5 text-xs font-medium leading-snug text-white">{landscape?"Ilustrasi lanskap":"Ilustrasi program · bukan dokumentasi klien"}</span>;
}
