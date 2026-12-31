/* >>> components/Links.jsx <<< */
import { Link } from 'react-router-dom';

export default function Links({ label, to }) {
  return (
    <>
      <Link to={to} className="text-sky-400 underline mt-4 inline-block">
        {label}
      </Link>
    </>
  );
}