import { ButtonHTMLAttributes } from 'react';

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className="w-full min-h-12 rounded-2xl bg-blue-600 px-4 py-3 text-white font-semibold" {...props} />;
}
