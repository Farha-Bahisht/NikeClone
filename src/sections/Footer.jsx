import { footerLogo } from "../assets/images";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => {
  return (
    <footer className="w-full py-8 bg-white">
      <div className="max-container">
        <div className="flex flex-col items-center justify-center">
          <p className="font-montserrat text-slate-gray text-center">
            &copy; 2025 Nike Clone. All rights reserved.
          </p>
          <p className="mt-2 font-montserrat text-slate-700 font-medium">
            Created by Farha Bahisht
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;