/* >>> pages/About.jsx <<< */
import Links from '../components/Links.jsx';

export default function About() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-sky-500">About Page</h2>
      <Links to="/" label="Voltar para Home" />
    </div>
  );
}