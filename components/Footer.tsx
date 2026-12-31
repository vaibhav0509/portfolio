export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-sm text-dim">
        <p>Vaibhav Mishra, {new Date().getFullYear()}</p>
        <nav aria-label="Footer" className="flex gap-6">
          <a href="/#work" className="py-3 transition-colors hover:text-fg">Work</a>
          <a href="/#contact" className="py-3 transition-colors hover:text-fg">Contact</a>
          <a href="/#top" className="py-3 transition-colors hover:text-fg">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
