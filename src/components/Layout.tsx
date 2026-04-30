import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-md p-4">
      <nav className="mb-4 flex flex-wrap gap-3 text-sm text-blue-600">
        <Link to="/">LP</Link><Link to="/home">Home</Link><Link to="/practice">Practice</Link><Link to="/history">History</Link><Link to="/review">Review</Link>
      </nav>
      <Outlet />
    </div>
  );
}
