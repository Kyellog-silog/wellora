export function Footer() {
  return (
    <footer className="bg-slate-900 px-6 py-8 text-sm text-slate-300">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 sm:flex-row sm:justify-between">
        <div>
          <h2 className="mb-2 font-semibold text-white">Service operator</h2>
          <p className="leading-relaxed">
            <strong>Wellora Labs, Inc.</strong>
            <br />
            228 Harbor View Rd, Suite 410
            <br />
            Austin, TX 78701
            <br />
            United States
          </p>
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-white">Legal</h2>
          <div className="flex flex-col gap-1">
            <a href="#" className="text-brand hover:underline">
              Terms &amp; Conditions
            </a>
            <a href="#" className="text-brand hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
