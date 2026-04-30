/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="w-full h-screen flex flex-col overflow-hidden bg-[#050505]">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 glass z-10 shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 w-full">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
               <div className="w-4 h-4 bg-[#050505] rounded-sm rotate-45"></div>
             </div>
             <div>
                <h1 className="text-xl font-bold tracking-tighter neon-text-cyan uppercase translate-y-[2px]">
                  Snake & Synth
                </h1>
                <p className="text-[10px] text-pink-400 uppercase tracking-[0.3em] font-bold hidden md:block">Protocol Initialization v1.0</p>
             </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="text-xs uppercase tracking-widest flex items-end gap-4">
                <span className="flex items-center gap-2 opacity-50">SYS.STATE <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse"></span></span>
                <span className="font-mono text-cyan-900 hidden md:block">199.32.44.1</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        <aside className="w-72 border-r border-white/5 glass p-6 hidden lg:flex flex-col">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-50 mb-6">Neural Playlist</p>
          <div className="space-y-4">
            <div className="song-active p-3 rounded-r-lg">
              <p className="text-sm font-medium neon-text-cyan">Neon Dreams</p>
              <p className="text-xs opacity-40 italic">Cyber-Architect.ai</p>
            </div>
            <div className="p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
              <p className="text-sm font-medium">Voltage Drift</p>
              <p className="text-xs opacity-40 italic">SynthMind_v4</p>
            </div>
            <div className="p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
              <p className="text-sm font-medium">Binary Sunset</p>
              <p className="text-xs opacity-40 italic">DeepBeat.exe</p>
            </div>
          </div>
          <div className="mt-auto p-4 rounded-xl border border-white/5 bg-white/5">
            <p className="text-[10px] uppercase tracking-wider opacity-40 mb-2">Game difficulty</p>
            <div className="flex justify-between items-center">
              <span className="text-xs">Hyper-Speed</span>
              <div className="w-12 h-5 bg-cyan-500/20 rounded-full flex items-center px-1">
                <div className="w-3 h-3 bg-cyan-400 rounded-full translate-x-7"></div>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-1 relative flex items-center justify-center p-8">
          <div className="absolute inset-0 canvas-grid opacity-30 pointer-events-none"></div>
          <SnakeGame />
        </section>

        <aside className="w-64 border-l border-white/5 glass p-6 hidden xl:block">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-50 mb-6">Recent Sessions</p>
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="text-xs font-mono opacity-40">01</div>
              <div>
                <p className="text-sm">1,150 pts</p>
                <p className="text-[10px] opacity-40">2 MINS AGO</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-xs font-mono opacity-40">02</div>
              <div>
                <p className="text-sm">0,840 pts</p>
                <p className="text-[10px] opacity-40">1 HOUR AGO</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-xs font-mono opacity-40">03</div>
              <div>
                <p className="text-sm">2,010 pts</p>
                <p className="text-[10px] opacity-40">YESTERDAY</p>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer / Music Player */}
      <footer className="glass border-t border-white/5 z-50">
        <MusicPlayer />
      </footer>
    </div>
  );
}
