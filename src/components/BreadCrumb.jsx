import { Link, useLocation } from "react-router-dom";

const Breadcrumbs = () => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="text-sm text-gray-600 flex flex-wrap items-center space-x-1">
      <Link to="/" className="hover:underline text-blue-600">
        Home
      </Link>
      {segments.map((seg, index) => {
        const path = "/" + segments.slice(0, index + 1).join("/");
        const label = decodeURIComponent(seg.replace(/-/g, " "));

        return (
          <span key={index} className="flex items-center space-x-1">
            <span>›</span>
            <Link
              to={path}
              className="hover:underline capitalize text-gray-700"
            >
              {label}
            </Link>
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
