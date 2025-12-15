'use client';

import {
  Home,
  Users,
  List,
  PencilLine,
  Radar,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const navItems = [
  { label: 'Overview', icon: Home, href: '/overview' },
  { label: 'Participants', icon: Users, href: '/participants' },
  { label: 'Attendance', icon: List, href: '/attendance' },
  { label: 'Grades', icon: PencilLine, href: '/trainings' },
  { label: 'Survey', icon: Radar, href: '/surveys' },
];

const settingsItem = { label: 'Settings', icon: Settings, href: '/settings' };

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-[calc(100vh-2rem)] w-20 flex flex-col items-center py-4 m-4" style={{ backgroundColor: '#EEF3FD', borderRadius: '40px', boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)' }}>
      <div className="flex flex-col items-center space-y-6">
        {navItems.map(({ label, icon: Icon, href }) => (
          <Link key={label} href={href} className="flex flex-col items-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full transition-all bg-white hover:bg-[#0B609D] group">
              <Icon className="w-6 h-6 transition-colors text-[#0B609D] group-hover:text-white" />
            </div>
            <span className="text-[12px] mt-1" style={{ color: '#0B609D' }}>{label}</span>
          </Link>
        ))}
      </div>
      
      <div className="mt-auto">
        <Link href={settingsItem.href} className="flex flex-col items-center">
          <div className="flex items-center justify-center w-14 h-14 rounded-full transition-all bg-white hover:bg-[#0B609D] group">
            <settingsItem.icon className="w-6 h-6 transition-colors text-[#0B609D] group-hover:text-white" />
          </div>
          <span className="text-[10px] mt-1" style={{ color: '#0B609D' }}>{settingsItem.label}</span>
        </Link>
      </div>
    </aside>
  );
}