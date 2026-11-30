export default function Footer() {
  return (
    <footer id="footer" className="mt-auto border-t border-outline bg-surface-container-low w-full relative z-10">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          © 2026 NISHTHA GUPTA · PORTFOLIO
        </span>
        <div className="flex items-center gap-gutter-md">
          <a
            href="#top"
            className="font-label text-label-sm text-primary hover:text-on-surface uppercase transition-colors duration-state-change"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
