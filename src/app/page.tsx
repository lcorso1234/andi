'use client';

const contactDetails = [
  { label: "First Name", value: "Andi" },
  { label: "Company", value: "DG Counseling Inc." },
  { label: "Phone", value: "1.773.216.1427" },
  {
    label: "Note",
    value: "Be in touch with divinity and your own super powers.",
  },
];

const vcardPayload = `BEGIN:VCARD
VERSION:3.0
N:Andi;;;
FN:Andi
ORG:DG Counseling Inc.
TEL;TYPE=CELL:+17732161427
NOTE:Be in touch with divinity and your own super powers.
END:VCARD`;

export default function Home() {
  const saveContact = () => {
    const blob = new Blob([vcardPayload.replace(/\n/g, "\r\n")], {
      type: "text/vcard",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "andi-dg-counseling.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6 text-white sm:py-12">
      <div className="relative w-full max-w-3xl">
        <div
          aria-hidden
          className="absolute inset-x-8 -top-6 h-24 rounded-full bg-[radial-gradient(circle,_rgba(57,255,20,0.35)_0%,_transparent_70%)] blur-3xl sm:inset-x-12 sm:-top-8 sm:h-32"
        />
        <div className="relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#2c333c] via-[#1f252d] to-[#14171d] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.75)] sm:rounded-[32px] sm:p-10">
          <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/5" />
          <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
            <div className="h-9 w-1 rounded-full bg-[#39ff14] sm:h-10" />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/50 sm:text-sm">
                Powered by DG Counseling Inc.
              </p>
              <p className="text-base text-white/70 sm:text-lg">
                The Power to be Healed. The Strength is in you.
              </p>
            </div>
          </div>

          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.6em] text-white/40 sm:text-xs">
            Mental Wellness Dispatch
          </p>
          <h1 className="mt-3 text-2xl font-semibold leading-snug text-white sm:mt-4 sm:text-4xl">
            The mental health community stigmatizes mental health. It uses the
            medical model which is counter-productive to what we do.
          </h1>
          <p className="mt-4 text-base text-white/80 sm:mt-6 sm:text-lg">
            “Be in touch with divinity and your own super powers.”
          </p>

          <div className="mt-6 grid gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 text-sm text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur sm:mt-8 sm:gap-6 sm:p-6">
            {contactDetails.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col gap-1 border-b border-white/10 pb-3 last:border-b-0 last:pb-0 sm:pb-4"
              >
                <span className="text-[0.6rem] uppercase tracking-[0.4em] text-white/40 sm:text-xs">
                  {label}
                </span>
                <span className="text-base font-medium text-white sm:text-lg">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <button
              type="button"
              className="btn-jiggle inline-flex items-center justify-center rounded-lg border border-[#39ff14]/70 bg-[#39ff14] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#0b0d10] shadow-[0_20px_45px_rgba(57,255,20,0.3)] transition-transform duration-200 sm:px-8 sm:text-sm"
              onClick={saveContact}
            >
              Save Contact
            </button>
            <p className="text-xs text-white/60 sm:text-sm">
              Tap above to keep Andi of DG Counseling Inc. on speed dial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
