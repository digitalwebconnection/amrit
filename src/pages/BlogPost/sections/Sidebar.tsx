import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import type { BlogPost } from '../../../types';

interface SidebarProps {
  recentPosts: BlogPost[];
  onOpenContact?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ recentPosts, onOpenContact }) => {
  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h3 className="text-lg font-bold text-slate-900 pb-3 mb-3 border-b border-slate-100">
          Recent Posts
        </h3>
        <ul className="space-y-3">
          {recentPosts.map((rp) => (
            <li key={rp.slug}>
              <Link
                to={`/${rp.slug}`}
                className="group flex items-start justify-between gap-2 text-sm font-medium text-slate-700 hover:text-primary-orange transition-colors"
              >
                <span className="line-clamp-2">{rp.title}</span>
                <ArrowRight size={14} className="shrink-0 mt-1 opacity-70" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-linear-to-br from-[#16286b] via-primary-blue to-[#0f172a] text-white p-6 shadow-md">
        <h3 className="text-lg font-bold mb-2">Planning a Solar Project?</h3>
        <p className="text-xs sm:text-sm text-blue-100 mb-4">
          Connect with Amrit Electricals for Tier-1 Adani Solar modules, Polycab inverters, and wholesale BOS pricing.
        </p>
        <a
          href="tel:+919700705020"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm mb-3"
        >
          <PhoneCall size={15} className="text-primary-orange" />
          <span>+91 97007 05020</span>
        </a>
        {onOpenContact && (
          <button
            type="button"
            onClick={onOpenContact}
            className="w-full py-2.5 rounded-lg bg-primary-orange hover:bg-white hover:text-primary-blue text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Get A Quote
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
