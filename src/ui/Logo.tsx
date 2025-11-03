import { Birdhouse } from "lucide-react";
import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to="/dashboard">
      <h1 className="flex items-center gap-2 font-[Poppins] text-2xl font-semibold tracking-tight cursor-pointer">
        <Birdhouse className="text-emerald-500 size-6" />
        <span>Nestify</span>
      </h1>
    </Link>
  );
};

export default Logo;
