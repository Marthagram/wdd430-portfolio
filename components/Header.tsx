
import { Suspense } from 'react';
import NavLinks from './NavLinks';

export default function Header() {
  return (
    <header className="bg-blue-100 text-red-900 py-4 shadow-md text-center">
      <div id="header-title" className="text-2xl font-bold">
        Martha Itohan Otasowie
      </div>

      <Suspense fallback={<p>Loading navigation...</p>}>
        <NavLinks />
      </Suspense>
    </header>
  );
}
