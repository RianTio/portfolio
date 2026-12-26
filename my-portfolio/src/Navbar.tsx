import linkedIn from "./assets/linkedin-svgrepo-com.svg";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-nearwhite pt-[env(safe-area-inset-top)]">
      <div className="p-1 border-b border-darkgrey flex items-center justify-between">
        <div>
          <p className="text-xl font-bold text-left text-darkgrey"> RT</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="mailto:riantio734@gmail.com"
            className="text-sm font-medium text-darkgrey hover:opacity-75 transition-opacity"
          >
            riantio734@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/rian-tio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="hover:opacity-75 transition-opacity"
          >
            <img src={linkedIn} alt="LinkedIn" className="w-6 h-6" />
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
