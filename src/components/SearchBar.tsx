import { useEffect, useRef, useState } from "react";

type Props = {
  value: string;
  onChange: (q: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search by title...",
}: Props) {

  const [local, setLocal] = useState(value);
  const timer = useRef<number | null>(null);

  useEffect(() => setLocal(value), [value]);

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onChange(local.trim()), 300);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [local, onChange]);

  return (
    <form className="max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
      <div className="relative w-full">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
          </svg>
        </div>

        <input type="search" id="search" value={local} onChange={(e) => setLocal(e.target.value)} placeholder={placeholder}
          className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 ps-10 focus:ring-blue-500 focus:border-blue-500"
        />

      </div>
    </form>
  );
}
