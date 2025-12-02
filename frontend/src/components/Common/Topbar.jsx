import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-primary text-white">
      <div className="container mx-auto flex justify-center md:justify-between items-center py-2 px-2">
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="hover:text-gray-300 transition">
            <TbBrandMeta className="size-5" />
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            <IoLogoInstagram className="size-5" />
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            <RiTwitterXLine className="size-4" />
          </a>
        </div>
        <div className="text-sm text-center">
            <span>We ship worldwide - Fast and reliable shipping!</span>
        </div>
        <div className="hidden md:block text-sm">
            <a href="tel:+1234567890" className="transition hover:text-gray-300">+91 9876543210</a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
