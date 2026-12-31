/* >>> pages/Home.jsx <<< */
import Links from '../components/Links.jsx';

export default function Home() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-amber-500">Home Page</h2>
      <Links to="/about" label="Ir para About" />
    </div>
  );
}