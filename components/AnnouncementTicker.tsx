const MSG =
  "     ▪     " +
  "COMMANDE MINIMUM : 1 ENSEMBLE COMPLET (HAUT + BAS) OU 2 ARTICLES MINIMUM" +
  "      ―       " +
  "SNAPCHAT : n2k.xi" +
  "     ▪     " +
  "COMMANDE MINIMUM : 1 ENSEMBLE COMPLET (HAUT + BAS) OU 2 ARTICLES MINIMUM" +
  "      ―       " +
  "SNAPCHAT : n2k.xi";

export default function AnnouncementTicker() {
  return (
    <div className="w-full bg-[#0d0d0d] border-b border-[#1a1a1a] overflow-hidden">
      <div className="ticker-track py-2.5">
        <span className="text-[#c8b49a] text-[9px] tracking-[0.35em] font-inter whitespace-nowrap">
          {MSG}
        </span>
        {/* duplicate for seamless loop */}
        <span className="text-[#c8b49a] text-[9px] tracking-[0.35em] font-inter whitespace-nowrap" aria-hidden>
          {MSG}
        </span>
      </div>
    </div>
  );
}
