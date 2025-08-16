

import hamburger from "../assets/icons/hamburger.svg";
import headerLogo from "../assets/images/header-logo.svg";

const Nav = () => {
  return (
    <header className="padding-x py-8 absolute z-10 w-full">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img
            src={headerLogo}
            alt="Nike Logo"
            width={130}
            height={29}
          />
        </a>
        <div className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
          <a href="#" className="font-montserrat leading-normal text-lg text-slate-gray">
            Home
          </a>
          <a href="#" className="font-montserrat leading-normal text-lg text-slate-gray">
            About Us
          </a>
          <a href="#" className="font-montserrat leading-normal text-lg text-slate-gray">
            Products
          </a>
          <a href="#" className="font-montserrat leading-normal text-lg text-slate-gray">
            Contact Us
          </a>
        </div>
        <div className="hidden max-lg:block">
          <img src={hamburger} alt="Hamburger" width={25} height={25} />
        </div>
      </nav>
    </header>
  );
};

export default Nav;