import React from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../common/BrandMark';

export const PublicNavbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="JobPilot home" className="shrink-0">
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="/#features" className="transition-colors hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0">
            Features
          </a>
          <a href="/#how-it-works" className="transition-colors hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0">
            How It Works
          </a>
          <a href="/#pricing" className="transition-colors hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0">
            Pricing
          </a>
          <Link to="/login" className="transition-colors hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0">
            Login
          </Link>
        </nav>

        <div className="flex items-center shrink-0">
          <Link
            to="/register"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
};
