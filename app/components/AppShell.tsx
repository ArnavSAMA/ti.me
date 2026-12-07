'use client';

import type React from 'react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Show } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import BackgroundBlobs from './BackgroundBlobs';
import NavBar from './NavBar';
import Sidebar from './Sidebar';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  return (
    <>
      <BackgroundBlobs />
      {pathname !== '/' && (
        <motion.div
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed top-0 left-0 right-0 z-50"
        >
          <NavBar />
        </motion.div>
      )}
      {pathname !== '/' && (
        <Show when="signed-in">
          <Sidebar onExpand={setIsSidebarExpanded} />
        </Show>
      )}
      <motion.main
        initial={{ y: 100 }}
        animate={{
          y: 0,
          marginLeft: pathname !== '/' ? (isSidebarExpanded ? '256px' : '72px') : '0px',
          width: pathname !== '/' ? (isSidebarExpanded ? 'calc(100% - 256px)' : 'calc(100% - 72px)') : '100%'
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="mt-16 relative z-10"
      >
        {children}
      </motion.main>
    </>
  );
}
