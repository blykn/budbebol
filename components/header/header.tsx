import HeaderNav from "./header-nav";
import HeaderActions from "./header-actions";
import HeaderLogo from "./header-logo";

export default function Header() {
  return (
    <header
      className="
        sticky w-full top-0 z-50 border-b border-zinc-400/70 dark:border-zinc-800/70
        bg-header/90 backdrop-blur
      "
    >
      <div
        className="
          mx-auto flex h-16 max-w-7xl items-center
          justify-between px-4 font-disket
        "
        
      >
        <HeaderLogo />
        <HeaderNav />
        {/* <HeaderActions /> */}
      </div>
    </header>
  );
}
