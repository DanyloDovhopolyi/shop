import HeaderNav from "./HeaderNav";
import HeaderActions from "./HeaderActions";

interface HeaderProps {
  currentPath?: string;
}

export default function Header({ currentPath = "/" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-vd-border/20">
      <nav className="container mx-auto px-6 py-5 flex items-center justify-between max-w-[1400px]">
        <HeaderNav currentPath={currentPath} />
        <HeaderActions />
      </nav>
    </header>
  );
}
