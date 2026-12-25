export default function Footer() {
  return (
    <footer className="bg-charcoal px-5 py-8 text-gray-400 sm:py-10">
      <div className="mx-auto max-w-6xl text-center">
        <h3 className="font-display mb-2 text-xl text-white sm:mb-3 sm:text-2xl">
          PREM&apos;S Pencil Sketches
        </h3>

        <p className="mb-5 text-sm sm:mb-6">
          Turning Photos Into Timeless Art
        </p>

        <div className="mb-5 flex justify-center gap-6 text-sm sm:mb-6">
          <a
            href="https://www.instagram.com/premchalase3?igsh=eDh1ZzRpZnlqY3k5"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Instagram
          </a>

          <a
            href="https://wa.me/917760973219"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            WhatsApp
          </a>
        </div>

        <p className="text-xs sm:text-sm">
          &copy; 2026 PREM&apos;S Pencil Sketches. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
