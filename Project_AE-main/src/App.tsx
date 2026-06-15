import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Sparkles,
  Search,
  X,
  ChevronRight,
  Database,
  User,
  Users,
  SlidersHorizontal,
  Info,
  Calendar,
  Zap,
  Activity,
  Cpu,
  Target,
  Bot
} from 'lucide-react';
import { TEAM_DETAILS, WORLD_TERMS, CHARACTERS, NEPTIRIA_UNITS, DRX_UNITS } from './data';
import { Character, TeamDetail, NeptiriaUnit, DrxUnit } from './types';

// Helper functions for bidirectional links
const findDrxByCharacter = (char: Character): DrxUnit | undefined => {
  if (!char.mech) return undefined;
  // Match by exact pilot name if available
  const byPilot = DRX_UNITS.find(drx => drx.pilot === char.name);
  if (byPilot) return byPilot;
  
  // Or match by mech name or code inside the char.mech string
  const lowerMech = char.mech.toLowerCase();
  const byNameOrCode = DRX_UNITS.find(drx => 
    lowerMech.includes(drx.name.toLowerCase()) || 
    (drx.code && lowerMech.includes(drx.code.toLowerCase()))
  );
  return byNameOrCode;
};

const findCharacterByDrx = (drx: DrxUnit): Character | undefined => {
  if (drx.pilot) {
    return CHARACTERS.find(char => char.name === drx.pilot);
  }
  if (drx.id === 'drx-arcadia') {
    return CHARACTERS.find(char => char.id === 'iris-bleria');
  }
  return CHARACTERS.find(char => 
    char.mech && (
      char.mech.toLowerCase().includes(drx.name.toLowerCase()) ||
      (drx.code && char.mech.toLowerCase().includes(drx.code.toLowerCase()))
    )
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'world' | 'personnel' | 'drx' | 'neptiria'>('world');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  const [selectedNeptiria, setSelectedNeptiria] = useState<NeptiriaUnit | null>(null);
  const [selectedDrx, setSelectedDrx] = useState<DrxUnit | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedWorldImage, setSelectedWorldImage] = useState<{ url: string; title: string; subtitle: string } | null>(null);

  // Smooth scroll handler with header offset height compensation
  const scrollToSection = (section: 'world' | 'personnel' | 'drx' | 'neptiria') => {
    const targetId =
      section === 'world'
        ? 'world-section'
        : section === 'personnel'
        ? 'personnel-section'
        : section === 'drx'
        ? 'drx-section'
        : 'neptiria-section';
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 95; // compensates for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveTab(section);
    }
  };

  // Filter characters
  const filteredCharacters = useMemo(() => {
    return CHARACTERS.filter((char) => {
      const matchTeam = selectedTeam === 'all' || char.team === selectedTeam;
      const matchGender = selectedGender === 'all' || char.gender === selectedGender;
      
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        char.name.toLowerCase().includes(q) ||
        char.rank.toLowerCase().includes(q) ||
        char.mech.toLowerCase().includes(q) ||
        char.mbti.toLowerCase().includes(q) ||
        char.specialty.toLowerCase().includes(q);

      return matchTeam && matchGender && matchSearch;
    });
  }, [searchQuery, selectedTeam, selectedGender]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTeam('all');
    setSelectedGender('all');
  };

  // Scroll spy to active tab synchronizer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-120px 0px -45% 0px',
      threshold: 0.1,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'world-section') {
            setActiveTab('world');
          } else if (entry.target.id === 'personnel-section') {
            setActiveTab('personnel');
          } else if (entry.target.id === 'drx-section') {
            setActiveTab('drx');
          } else if (entry.target.id === 'neptiria-section') {
            setActiveTab('neptiria');
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    const worldEl = document.getElementById('world-section');
    const personnelEl = document.getElementById('personnel-section');
    const drxEl = document.getElementById('drx-section');
    const neptiriaEl = document.getElementById('neptiria-section');

    if (worldEl) observer.observe(worldEl);
    if (personnelEl) observer.observe(personnelEl);
    if (drxEl) observer.observe(drxEl);
    if (neptiriaEl) observer.observe(neptiriaEl);

    return () => {
      if (worldEl) observer.unobserve(worldEl);
      if (personnelEl) observer.unobserve(personnelEl);
      if (drxEl) observer.unobserve(drxEl);
      if (neptiriaEl) observer.unobserve(neptiriaEl);
    };
  }, []);

  // Keyboard navigation for closing modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else if (selectedWorldImage) {
          setSelectedWorldImage(null);
        } else {
          setSelectedChar(null);
          setSelectedNeptiria(null);
          setSelectedDrx(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomed, selectedWorldImage]);

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100 flex flex-col justify-between selection:bg-[#00e5ff]/30 selection:text-white font-sans relative overflow-x-clip">
      {/* Background neon grids */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,197,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(0,197,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-[#00e5ff]/3 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl from-[#4f46e5]/3 to-transparent blur-[150px] pointer-events-none" />

      {/* Top Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#07090f]/95 border-b border-slate-800/80 backdrop-blur-md px-3 py-2.5 sm:px-6 sm:py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 w-full">
          {/* Logo & Title */}
          <div className="flex items-center gap-2 sm:gap-3 mr-auto sm:mr-0">
            <div className="bg-[#00e5ff]/10 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border border-[#00e5ff]/30 shadow-[0_0_10px_rgba(0,229,255,0.1)] flex-shrink-0">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-[#00e5ff] animate-pulse" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base md:text-lg font-black tracking-wider text-white">
                USDF ARCHIVE
              </h1>
              <p className="hidden md:block text-[10px] md:text-xs text-[#64748b] tracking-normal mt-0.5 font-medium">
                에테리온-06 특무시험비행대 통합 데이터베이스 
                <span className="text-[#00e5ff]/90 ml-2 px-1.5 py-0.5 bg-[#00e5ff]/10 border border-[#00e5ff]/20 rounded text-[9px] font-mono font-bold tracking-tight">
                  PRETENDARD_READY
                </span>
              </p>
            </div>
          </div>

          {/* Navigation Tabs (Horizontal Row, even on mobile) */}
          <nav className="flex items-center gap-1 p-1 bg-[#0f172a] rounded-xl border border-slate-800/60 w-full sm:w-auto justify-center flex-nowrap overflow-x-auto no-scrollbar">
            <button
               onClick={() => scrollToSection('world')}
               className={`relative flex items-center gap-1 sm:gap-2 px-2.5 py-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs md:text-sm font-semibold transition-all duration-300 flex-1 sm:w-28 md:w-32 lg:w-36 justify-center cursor-pointer whitespace-nowrap ${
                activeTab === 'world'
                  ? 'text-[#07090f] bg-[#00e5ff] font-bold shadow-[0_0_10px_rgba(0,229,255,0.3)]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>세계관 DB</span>
            </button>

            <button
              onClick={() => scrollToSection('personnel')}
              className={`relative flex items-center gap-1 sm:gap-2 px-2.5 py-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs md:text-sm font-semibold transition-all duration-300 flex-1 sm:w-28 md:w-32 lg:w-36 justify-center cursor-pointer whitespace-nowrap ${
                activeTab === 'personnel'
                  ? 'text-[#07090f] bg-[#00e5ff] font-bold shadow-[0_0_10px_rgba(0,229,255,0.3)]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>인원 DB</span>
            </button>

            <button
              onClick={() => scrollToSection('drx')}
              className={`relative flex items-center gap-1 sm:gap-2 px-2.5 py-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs md:text-sm font-semibold transition-all duration-300 flex-1 sm:w-28 md:w-32 lg:w-36 justify-center cursor-pointer whitespace-nowrap ${
                activeTab === 'drx'
                  ? 'text-[#07090f] bg-[#00e5ff] font-bold shadow-[0_0_10px_rgba(0,229,255,0.3)]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>DRX 정보</span>
            </button>

            <button
              onClick={() => scrollToSection('neptiria')}
              className={`relative flex items-center gap-1 sm:gap-2 px-2.5 py-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs md:text-sm font-semibold transition-all duration-300 flex-1 sm:w-28 md:w-32 lg:w-36 justify-center cursor-pointer whitespace-nowrap ${
                activeTab === 'neptiria'
                  ? 'text-[#07090f] bg-[#00e5ff] font-bold shadow-[0_0_10px_rgba(0,229,255,0.3)]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>넵티리아</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container - Arranged sequentially for infinite vertical scrolling and superb mobile accessibility */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 relative z-10 w-full flex-grow space-y-20">
        
        {/* World DB Section */}
        <section id="world-section" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            {/* Introduction Banner */}
            <div className="bg-gradient-to-r from-[#0f172a] via-[#1e293b]/50 to-[#0f172a] p-6 md:p-8 rounded-2xl border border-slate-800/80 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00e5ff]/5 to-transparent blur-xl pointer-events-none" />
              <h2 className="text-lg md:text-2xl font-bold text-white flex items-center gap-2.5">
                <Sparkles className="w-5.5 h-5.5 text-[#00e5ff]" />
                <span>전술 통제실 세계관 데이터 아카이브</span>
              </h2>
            </div>

            {/* World Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {WORLD_TERMS.map((term, index) => (
                <div
                  key={term.id}
                  className="relative bg-[#0b101b]/90 border border-slate-800/90 rounded-2xl p-6 md:p-8 overflow-hidden hover:border-[#00e5ff]/40 hover:shadow-[0_0_25px_rgba(0,229,255,0.04)] transition-all duration-300 group"
                >
                  {/* Visual left edge highlighting */}
                  <div className="absolute top-0 left-0 w-0.5 h-full bg-[#00c5ff]/80 group-hover:bg-[#00e5ff] transition-all duration-300" />
                  
                  {/* Device HUD Top decoration */}
                  <div className="absolute top-3 right-4 font-mono text-[9px] text-[#64748b] tracking-wider select-none">
                    REF_ID // 0{index + 1}
                  </div>

                  <div className="flex flex-col h-full justify-between">
                    <div className="mb-4">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-[#00e5ff] font-mono block">
                        {term.subtitle}
                      </span>
                      <h3 className="text-lg md:text-xl font-bold text-white mt-1.5 group-hover:text-[#00e5ff] transition-colors duration-300">
                        {term.title}
                      </h3>
                    </div>
                    
                    {term.imageUrl && (
                      <div 
                        onClick={() => setSelectedWorldImage({ url: term.imageUrl!, title: term.title, subtitle: term.subtitle })}
                        className="relative w-full h-44 md:h-52 bg-slate-950/80 rounded-xl overflow-hidden mb-4 border border-slate-800/80 group-hover:border-[#00e5ff]/20 transition-all duration-300 cursor-zoom-in group/img"
                      >
                        <img 
                          src={term.imageUrl} 
                          alt={term.title} 
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500 select-none"
                          referrerPolicy="no-referrer"
                        />
                        {/* Zoom overlay hint */}
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="bg-slate-950/90 text-[#00e5ff] text-[10px] font-bold px-3 py-1.5 rounded-lg border border-[#00e5ff]/30 flex items-center gap-1.5 backdrop-blur-sm shadow-md">
                            <Search className="w-3.5 h-3.5 text-[#00e5ff]" />
                            <span>이미지 확대 보기</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <p 
                      className="text-xs md:text-sm text-slate-400 leading-relaxed font-light [&>strong]:text-slate-400 [&>strong]:font-light"
                      dangerouslySetInnerHTML={{ __html: term.description }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Tactical Separation Deco Divider Line */}
        <div className="relative py-4 select-none">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-800/70"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-mono">
            <span className="bg-[#07090f] px-4 text-[#64748b] text-[10px] tracking-[0.25em] font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]/70 animate-pulse" />
              USDF BIOGRAPHICS CONTINUUM RECORD
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]/70 animate-pulse" />
            </span>
          </div>
        </div>

        {/* Personnel DB Section */}
        <section id="personnel-section" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {/* Search & Custom Filter Bar */}
            <div className="bg-[#0b101b]/95 border border-slate-800 rounded-2xl p-5 md:p-6 flex flex-col lg:flex-row gap-5 items-center justify-between">
              
              {/* Search Box */}
              <div className="relative w-full lg:w-96 flex-shrink-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="이름, 기체명, 성격, MBTI 검색..."
                  className="w-full bg-[#0f172a] text-sm text-white placeholder-slate-500 pl-10 pr-10 py-3 rounded-xl border border-slate-850 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff] transition-all font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-opacity p-0.5 hover:bg-slate-800 rounded-md cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Filters Row */}
              <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-start lg:justify-end">
                {/* Team selection buttons */}
                <div className="flex flex-wrap gap-1 p-1 bg-[#0f172a] rounded-xl border border-slate-800/80">
                  <button
                    onClick={() => setSelectedTeam('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider transition-all cursor-pointer ${
                      selectedTeam === 'all'
                        ? 'bg-slate-800 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    전체
                  </button>
                  {Object.keys(TEAM_DETAILS).map((teamKey) => {
                    const t = TEAM_DETAILS[teamKey];
                    const isSel = selectedTeam === teamKey;
                    let classOverride = 'text-slate-400 hover:text-slate-250';
                    if (isSel) {
                      if (teamKey === 'aetherion') classOverride = 'bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/35';
                      if (teamKey === 'arcadia') classOverride = 'bg-[#00c5ff]/20 text-[#00c5ff] border border-[#00c5ff]/35';
                      if (teamKey === 'beta') classOverride = 'bg-[#ffaa00]/20 text-[#ffaa00] border border-[#ffaa00]/35';
                    }
                    return (
                      <button
                        key={teamKey}
                        onClick={() => setSelectedTeam(teamKey)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wider transition-all cursor-pointer ${classOverride}`}
                      >
                        {t.name}
                      </button>
                    );
                  })}
                </div>

                {/* Gender selection buttons */}
                <div className="flex gap-1 p-1 bg-[#0f172a] rounded-xl border border-slate-800/80">
                  <button
                    onClick={() => setSelectedGender('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedGender === 'all'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-250'
                    }`}
                  >
                    성별: 전체
                  </button>
                  <button
                    onClick={() => setSelectedGender('♀')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      selectedGender === '♀'
                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/35'
                        : 'text-slate-400 hover:text-indigo-300'
                    }`}
                  >
                    ♀ 여성
                  </button>
                  <button
                    onClick={() => setSelectedGender('♂')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      selectedGender === '♂'
                        ? 'bg-sky-600/20 text-sky-400 border border-sky-500/35'
                        : 'text-slate-400 hover:text-sky-305'
                    }`}
                  >
                    ♂ 남성
                  </button>
                </div>
              </div>
            </div>

            {/* Status information banner */}
            <div className="text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center px-2 gap-2 mt-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>검색 결과: 총 <strong>{filteredCharacters.length}</strong>명의 정예 요원이 배정되었습니다.</span>
              </span>
              {(selectedTeam !== 'all' || selectedGender !== 'all' || searchQuery !== '') && (
                <button
                  onClick={handleResetFilters}
                  className="text-[#00e5ff] hover:underline flex items-center gap-1 font-bold cursor-pointer hover:text-[#00e5ff]/80 transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  필터 초기화
                </button>
              )}
            </div>

            {/* Character Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredCharacters.map((char) => {
                  const teamInfo = TEAM_DETAILS[char.team] || {
                    name: char.teamLabel,
                    colorBg: 'bg-slate-800/10',
                    colorText: 'text-slate-405',
                    colorBorder: 'border-slate-800',
                  };
                  return (
                    <motion.div
                      key={char.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => setSelectedChar(char)}
                      className="group flex flex-col justify-between bg-[#0b101b]/95 border border-slate-800/90 rounded-2xl p-4.5 hover:border-slate-750/70 transition-all duration-300 cursor-pointer shadow-xl overflow-hidden hover:shadow-[0_0_20px_rgba(0,197,255,0.03)]"
                    >
                      <div>
                        {/* Character Avatar Box */}
                        <div className="relative w-full h-64 bg-[#040710]/95 rounded-xl overflow-hidden mb-4.5 border border-slate-850 flex items-center justify-center">
                          <img
                            src={char.imageUrl}
                            alt={char.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 rounded-xl select-none"
                          />
                          
                          {/* Team label badge */}
                          <div className="absolute top-3.5 left-3.5 z-10">
                            <span className={`text-[10px] font-bold tracking-wider px-3 py-1 rounded-lg uppercase shadow-md ${teamInfo.colorBg} ${teamInfo.colorText} border border-slate-800/20`}>
                              {teamInfo.name}
                            </span>
                          </div>

                          {/* Tactical Corner HUD frame */}
                          <div className="absolute inset-2 border border-[#00e5ff]/10 pointer-events-none rounded flex flex-col justify-between p-1.5">
                            <div className="flex justify-between">
                              <span className="w-2 h-2 border-t border-l border-[#00e5ff]/40"></span>
                              <span className="w-2 h-2 border-t border-r border-[#00e5ff]/40"></span>
                            </div>
                            <div className="flex justify-between">
                              <span className="w-2 h-2 border-b border-l border-[#00e5ff]/40"></span>
                              <span className="w-2 h-2 border-b border-r border-[#00e5ff]/40"></span>
                            </div>
                          </div>
                        </div>

                        {/* Base Personal metadata details */}
                        <div className="flex justify-between items-start mb-3 pb-3 border-b border-slate-850">
                          <div>
                            <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#00e5ff] transition-colors duration-300">
                              {char.name}
                            </h3>
                            <span className="text-[10px] font-mono text-slate-500 block mt-1 tracking-tight">
                              MBTI // {char.mbti} ({char.enneagram})
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-bold text-slate-300 px-2 py-1 bg-slate-900 border border-slate-800/60 rounded-md">
                              {char.rank}
                            </span>
                          </div>
                        </div>

                        {/* Quick details block */}
                        <div className={`grid ${char.mech ? 'grid-cols-3' : 'grid-cols-2'} gap-2.5 text-[11px] text-slate-400 bg-slate-950/60 p-3.5 rounded-xl border border-slate-900/60`}>
                          <div>
                            <span className="text-slate-500 text-[9px] block font-extrabold mb-1 tracking-wider uppercase">AGE</span>
                            <span className="font-semibold text-slate-200">{char.age}세</span>
                          </div>
                          <div>
                            <span className="text-slate-500 text-[9px] block font-extrabold mb-1 tracking-wider uppercase">GENDER</span>
                            <span className="font-semibold text-slate-200">
                              {char.gender === '♀' ? '여성 (♀)' : '남성 (♂)'}
                            </span>
                          </div>
                          {char.mech && (
                            <div
                              onClick={(e) => {
                                const matched = findDrxByCharacter(char);
                                if (matched) {
                                  e.stopPropagation();
                                  setSelectedDrx(matched);
                                }
                              }}
                              className={findDrxByCharacter(char) ? 'cursor-pointer group/mech' : ''}
                            >
                              <span className="text-slate-500 text-[9px] block font-extrabold mb-1 tracking-wider uppercase">DRX 전용기 ➔</span>
                              <span className={`font-mono font-bold tracking-tighter truncate block ${findDrxByCharacter(char) ? 'text-[#00e5ff] group-hover/mech:text-cyan-400 group-hover/mech:underline' : 'text-amber-500'}`} title={char.mech}>
                                {char.mech}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Interactive footer line */}
                      <div className="flex items-center justify-between border-t border-slate-900 mt-4.5 pt-3.5 text-xs text-slate-500 font-semibold group-hover:text-slate-300 transition-colors">
                        <span>기록 분석 및 전투 능력치</span>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#00e5ff] group-hover:translate-x-1.5 transition-all duration-300" />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Fallback empty view */}
            {filteredCharacters.length === 0 && (
              <div className="bg-[#0b101b]/95 border border-dashed border-slate-800 rounded-2xl py-20 text-center">
                <User className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-400">일치 데이터를 백업할 수 없습니다</h3>
                <p className="text-xs md:text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
                  입력하신 검색어 또는 다용도 필터에 부합하는 USDF 아르카디아 소속 파일럿 기량이 부재합니다. 철자가 정확한지 확인 후 다시 탐색하여 주십시오.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 px-4 py-2 text-xs font-bold text-[#07090f] bg-[#00e5ff] rounded-lg shadow-md hover:bg-[#00e5ff]/90 transition-all cursor-pointer"
                >
                  필터 및 조건 초기화
                </button>
              </div>
            )}
          </motion.div>
        </section>

        {/* Tactical Separation Deco Divider Line for DRX */}
        <div className="relative py-4 select-none">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-[#00e5ff]/30"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-mono">
            <span className="bg-[#07090f] px-4 text-[#00e5ff] text-[10px] tracking-[0.25em] font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
              USDF DRX ARMORED UNIT SYSTEM FILE
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
            </span>
          </div>
        </div>

        {/* DRX DB Section */}
        <section id="drx-section" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            {/* Introduction Banner (Cyan DRX theme) */}
            <div className="bg-gradient-to-r from-[#0d1e2d] via-[#102434]/50 to-[#0d1e2d] p-6 md:p-8 rounded-2xl border border-[#00e5ff]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00e5ff]/10 to-transparent blur-xl pointer-events-none" />
              <h2 className="text-lg md:text-2xl font-bold text-[#00e5ff] flex items-center gap-2.5">
                <Cpu className="w-5.5 h-5.5 text-[#00e5ff]" />
                <span>아르카디아 특무병기 DRX 데이터베이스</span>
              </h2>
            </div>

            {/* DRX Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {DRX_UNITS.map((unit, index) => (
                <div
                  key={unit.id}
                  onClick={() => setSelectedDrx(unit)}
                  className="group flex flex-col justify-between bg-[#080d1a]/95 border border-[#14263a]/75 rounded-2xl p-4.5 hover:border-[#00e5ff]/60 transition-all duration-300 cursor-pointer shadow-xl overflow-hidden hover:shadow-[0_0_20px_rgba(0,229,255,0.06)]"
                >
                  <div>
                    {/* Mech Image with Cyan HUD overlay */}
                    <div className="relative w-full h-64 bg-[#050914]/95 rounded-xl overflow-hidden mb-4.5 border border-[#142336] flex items-center justify-center">
                      <img
                        src={unit.imageUrl}
                        alt={unit.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 rounded-xl select-none"
                      />
                      
                      {/* Code Badge */}
                      <div className="absolute top-3.5 left-3.5 z-10">
                        <span className="text-[10px] font-mono font-bold tracking-wider px-3 py-1 bg-slate-950/80 text-[#00e5ff] border border-cyan-500/30 rounded-lg shadow-md uppercase">
                          {unit.code}
                        </span>
                      </div>

                      {/* Tactical HUD Corner lines */}
                      <div className="absolute inset-2 border border-cyan-500/10 pointer-events-none rounded flex flex-col justify-between p-1.5">
                        <div className="flex justify-between">
                          <span className="w-2 h-2 border-t border-l border-cyan-500/40"></span>
                          <span className="w-2 h-2 border-t border-r border-cyan-500/40"></span>
                        </div>
                        <div className="flex justify-between">
                          <span className="w-2 h-2 border-b border-l border-cyan-500/40"></span>
                          <span className="w-2 h-2 border-b border-r border-cyan-500/40"></span>
                        </div>
                      </div>
                    </div>

                    {/* Base Info */}
                    <div className="flex justify-between items-start mb-3 pb-3 border-b border-[#142336]">
                      <div>
                        {unit.isShip ? (
                          <span className="text-[10px] font-mono font-extrabold text-[#00e5ff] uppercase tracking-tight block mb-0.5">FLAGSHIP COMMAND</span>
                        ) : unit.pilot ? (
                          <span
                            onClick={(e) => {
                              const pilotChar = CHARACTERS.find(char => char.name === unit.pilot);
                              if (pilotChar) {
                                e.stopPropagation();
                                setSelectedChar(pilotChar);
                              }
                            }}
                            className="text-[10px] font-mono font-extrabold text-[#00c5ff] hover:text-[#00e5ff] hover:underline block mb-0.5 uppercase tracking-tight cursor-pointer"
                            title={`${unit.pilot} 파일럿 상세 정보 보기`}
                          >
                            PILOT // {unit.pilot} ➔
                          </span>
                        ) : null}
                        <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#00e5ff] transition-colors duration-300">
                          {unit.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-slate-300 px-2 py-1 bg-slate-900/60 border border-slate-700/50 rounded-md font-mono">
                          {unit.isShip ? 'COMMAND' : 'DRX UNIT'}
                        </span>
                      </div>
                    </div>

                    {/* Class & Specs description */}
                    <div className="space-y-3 mb-3">
                      <div className="text-xs text-[#cbd5e1]/70 leading-relaxed font-normal">
                        <span className="text-slate-500 font-mono text-[10px]">CLASSIFICATION:</span> <span className="text-slate-300 font-medium">{unit.classType}</span>
                      </div>

                      {/* Dimensions details block - matching Neptiria style in cyan */}
                      <div className="text-[11px] text-[#e2e8f0]/80 bg-cyan-950/20 p-3 rounded-xl border border-[#00e5ff]/20">
                        <span className="text-[#00e5ff] text-[9px] block font-extrabold mb-1 tracking-wider uppercase font-mono">DIMENSIONS & SIZE</span>
                        <span className="font-semibold text-slate-300">{unit.specs}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="flex items-center justify-between border-t border-[#122133] mt-4.5 pt-3.5 text-xs text-slate-500 font-semibold group-hover:text-cyan-400 transition-colors">
                    <span>기체 원격 연동 및 상세 무장 사양</span>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#00e5ff] group-hover:translate-x-1.5 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Tactical Separation Deco Divider Line for Neptiria */}
        <div className="relative py-4 select-none">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-[#f43f5e]/30"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-mono">
            <span className="bg-[#07090f] px-4 text-[#f43f5e] text-[10px] tracking-[0.25em] font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse" />
              NEPTIRIA ACTIVE THREAT INTEGRATION FILE
              <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse" />
            </span>
          </div>
        </div>

        {/* Neptiria DB Section */}
        <section id="neptiria-section" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            {/* Introduction Banner (Crimson Threat Theme) */}
            <div className="bg-gradient-to-r from-[#1e111a] via-[#2d121c]/50 to-[#1e111a] p-6 md:p-8 rounded-2xl border border-[#f43f5e]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#f43f5e]/10 to-transparent blur-xl pointer-events-none" />
              <h2 className="text-lg md:text-2xl font-bold text-[#f43f5e] flex items-center gap-2.5">
                <Bot className="w-5.5 h-5.5 text-[#f43f5e]" />
                <span>적대 기계생명체 '넵티리아' 데이터베이스</span>
              </h2>
            </div>

            {/* Neptiria Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {NEPTIRIA_UNITS.map((unit, index) => (
                <div
                  key={unit.id}
                  onClick={() => setSelectedNeptiria(unit)}
                  className="group flex flex-col justify-between bg-[#0e090f]/95 border border-[#3c1b22]/70 rounded-2xl p-4.5 hover:border-[#f43f5e]/60 transition-all duration-300 cursor-pointer shadow-xl overflow-hidden hover:shadow-[0_0_20px_rgba(244,63,94,0.06)]"
                >
                  <div>
                    {/* Mech Avatar Box with Red HUD decor */}
                    <div className="relative w-full h-64 bg-[#0a0508]/95 rounded-xl overflow-hidden mb-4.5 border border-[#3b1219] flex items-center justify-center">
                      <img
                        src={unit.imageUrl}
                        alt={unit.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 rounded-xl select-none"
                      />
                      
                      {/* Code Badge */}
                      <div className="absolute top-3.5 left-3.5 z-10">
                        <span className="text-[10px] font-mono font-bold tracking-wider px-3 py-1 bg-rose-950/80 text-[#f43f5e] border border-rose-500/30 rounded-lg shadow-md uppercase">
                          {unit.code}
                        </span>
                      </div>

                      {/* Tactical Red HUD Corner lines */}
                      <div className="absolute inset-2 border border-rose-500/10 pointer-events-none rounded flex flex-col justify-between p-1.5">
                        <div className="flex justify-between">
                          <span className="w-2 h-2 border-t border-l border-rose-500/40"></span>
                          <span className="w-2 h-2 border-t border-r border-rose-500/40"></span>
                        </div>
                        <div className="flex justify-between">
                          <span className="w-2 h-2 border-b border-l border-rose-500/40"></span>
                          <span className="w-2 h-2 border-b border-r border-rose-500/40"></span>
                        </div>
                      </div>
                    </div>

                    {/* Base Info */}
                    <div className="flex justify-between items-start mb-3 pb-3 border-b border-[#3b1219]">
                      <div>
                        <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#f43f5e] transition-colors duration-300">
                          {unit.name}
                        </h3>
                        <span className="text-[10px] font-mono text-rose-500 block mt-1 tracking-tight">
                          CLASSIFICATION // {unit.classification}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-rose-400 px-2 py-1 bg-rose-950/40 border border-rose-900/60 rounded-md font-mono">
                          {unit.combatRating}
                        </span>
                      </div>
                    </div>

                    {/* Dimensions details block */}
                    <div className="text-[11px] text-[#e2e8f0]/80 bg-rose-950/20 p-3 rounded-xl border border-rose-900/40">
                      <span className="text-rose-500 text-[9px] block font-extrabold mb-1 tracking-wider uppercase font-mono">DIMENSIONS & SIZE</span>
                      <span className="font-semibold text-slate-300">{unit.size}</span>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="flex items-center justify-between border-t border-[#31151b] mt-4.5 pt-3.5 text-xs text-slate-500 font-semibold group-hover:text-rose-400 transition-colors">
                    <span>무장 세부 제약 및 심층 정보</span>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#f43f5e] group-hover:translate-x-1.5 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

      </main>

      {/* Footer information */}
      <footer className="border-t border-slate-800/80 py-6 px-6 relative z-10 bg-[#04060b] w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-medium tracking-tight">
          <span className="font-mono flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>USDF SECURITY ARCHIVE TERMINAL // STANDALONE SUITE VERSION 5.25</span>
          </span>
          <span className="text-center md:text-right font-sans font-semibold">
            © 프로젝트 에테리온 · All rights reserved
          </span>
        </div>
      </footer>

      {/* Character Profile Modal (High Detail Analysis Panel) */}
      <AnimatePresence>
        {selectedChar && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Dark blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedChar(null)}
              className="absolute inset-0 bg-[#020408]/90 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl bg-[#080d1a] border border-slate-800 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10 flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Dynamic glowing bar decor */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00e5ff] via-[#4f46e5] to-[#f43f5e] z-30" />

              {/* Close Button - positioned absolutely at top-right of the modal box, but outside scrolling content with higher z-index */}
              <button
                onClick={() => setSelectedChar(null)}
                className="absolute right-5 top-5 text-slate-450 hover:text-white bg-slate-950/80 p-2.5 rounded-xl transition-all hover:scale-105 z-55 hover:bg-slate-900 border border-slate-800/60 cursor-pointer shadow-lg"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Scrollable Content Outer Wrapper */}
              <div className="overflow-y-auto no-scrollbar w-full flex-grow">
                {/* Character Header Image Showcase */}
                <div
                  onClick={() => setIsZoomed(true)}
                  className="relative w-full h-80 md:h-96 bg-[#040710] flex-shrink-0 border-b border-slate-800/60 overflow-hidden flex items-center justify-center p-4 cursor-zoom-in group"
                >
                <img
                  src={selectedChar.imageUrl}
                  alt={selectedChar.name}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full object-contain object-top opacity-95 rounded-lg select-none group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* HUD Overlay Frame */}
                <div className="absolute inset-5 border border-[#00e5ff]/20 pointer-events-none rounded-lg flex flex-col justify-between p-2">
                  <div className="flex justify-between">
                    <span className="w-2 h-2 border-t border-l border-[#00e5ff]/50"></span>
                    <span className="w-2 h-2 border-t border-r border-[#00e5ff]/50"></span>
                  </div>
                  <div className="flex justify-between">
                    <span className="w-2 h-2 border-b border-l border-[#00e5ff]/50"></span>
                    <span className="w-2 h-2 border-b border-r border-[#00e5ff]/50"></span>
                  </div>
                </div>

                {/* HUD Caption overlay */}
                <div className="absolute bottom-5 left-5 right-5 text-center bg-slate-950/85 py-2 px-4 rounded-lg border border-slate-800/70 backdrop-blur-sm font-mono text-[10px] text-[#00e5ff]/90 flex items-center justify-between shadow-lg">
                  <span className="font-semibold tracking-wider">PILOT_UID: {selectedChar.id.toUpperCase()}</span>
                  <span className="font-sans font-extrabold text-[#00e5ff] animate-pulse flex items-center gap-1">
                    🔍 원본 초상화 확대 보기
                  </span>
                </div>
              </div>

              {/* Information / Tactical Details Panel */}
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  {/* Team badge & official rank */}
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-900 border border-slate-800/80 ${TEAM_DETAILS[selectedChar.team]?.colorText || 'text-cyan-400'}`}>
                      {selectedChar.teamLabel}
                    </span>
                    <span className="text-xs text-slate-400 font-bold tracking-tight">
                      {selectedChar.rank}
                    </span>
                  </div>

                  {/* Character Name & MBTI */}
                  <h2 className="text-2xl md:text-3xl font-black text-white">{selectedChar.name}</h2>
                  <p className="text-xs font-mono text-slate-500 mt-1 tracking-wider uppercase font-semibold">
                    BIOMETRIC PROFILE STATUS // MBTI: {selectedChar.mbti} ({selectedChar.enneagram})
                  </p>
                </div>

                {/* Biographics Grid */}
                <div className="bg-slate-950/60 p-5 border border-slate-900 rounded-2xl text-xs md:text-sm space-y-4">
                  <div className="grid grid-cols-2 gap-4 border-b border-slate-900/60 pb-3">
                    <div>
                      <span className="text-slate-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">PILOT AGE</span>
                      <span className="text-white font-semibold text-sm">{selectedChar.age}세</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">GENDER</span>
                      <span className="text-white font-semibold text-sm">
                        {selectedChar.gender === '♀' ? '여성 (♀)' : '남성 (♂)'}
                      </span>
                    </div>
                  </div>
                   {selectedChar.mech && (
                    <div>
                      <span className="text-slate-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">CUSTOM DRX MECH (탑승 기체)</span>
                      {findDrxByCharacter(selectedChar) ? (
                        <button
                          onClick={() => {
                            const drx = findDrxByCharacter(selectedChar);
                            if (drx) {
                              setSelectedChar(null);
                              setSelectedDrx(drx);
                            }
                          }}
                          className="text-[#00e5ff] hover:text-[#00c5ff] hover:underline font-mono font-bold text-sm md:text-base mt-1 block text-left transition-all cursor-pointer flex items-center gap-1.5"
                          title={`${selectedChar.mech} 상세 정보 보기`}
                        >
                          <span>{selectedChar.mech}</span>
                          <ChevronRight className="w-4 h-4 inline-block text-cyan-400" />
                        </button>
                      ) : (
                        <span className="text-[#00e5ff] font-mono font-bold text-sm md:text-base mt-1 block select-all" title={selectedChar.mech}>
                          {selectedChar.mech}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Specialty Segment */}
                <div className="space-y-2 bg-[#0c1324] border border-slate-800/70 p-4.5 rounded-2xl">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#00e5ff] tracking-tight">
                    <Info className="w-4.5 h-4.5" />
                    <span>요원 특기 분야 (SPECIAL RESOURCE)</span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-205 font-medium leading-relaxed mt-1">
                    {selectedChar.specialty}
                  </p>
                </div>

                {/* Complete Observational details description */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-350 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-900 pb-2">
                    <Shield className="w-4 h-4 text-[#00e5ff]" />
                    <span>상세 기밀 인지 관찰 보고</span>
                  </h4>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-h-[180px] overflow-y-auto pr-1 select-text selection:bg-[#00e5ff]/50">
                    {selectedChar.description}
                  </p>
                </div>
              </div>

              </div> {/* Close Scrollable Content Outer Wrapper */}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Neptiria Mech Profile Modal (High Detail Threat Analysis Panel) */}
      <AnimatePresence>
        {selectedNeptiria && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Dark blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNeptiria(null)}
              className="absolute inset-0 bg-[#040103]/90 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl bg-[#14060b] border border-[#4a1822] rounded-3xl shadow-[0_0_50px_rgba(244,63,94,0.15)] z-10 flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Dynamic glowing red bar decor */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#f43f5e] via-[#b91c1c] to-[#fda4af] z-30" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedNeptiria(null)}
                className="absolute right-5 top-5 text-rose-300 hover:text-white bg-rose-950/80 p-2.5 rounded-xl transition-all hover:scale-105 z-55 hover:bg-rose-900 border border-rose-900/40 cursor-pointer shadow-lg"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Scrollable Content Outer Wrapper */}
              <div className="overflow-y-auto no-scrollbar w-full flex-grow">
                {/* Mech Header Image Showcase */}
                <div
                  onClick={() => setIsZoomed(true)}
                  className="relative w-full h-80 md:h-96 bg-[#080204] flex-shrink-0 border-b border-rose-900/40 overflow-hidden flex items-center justify-center p-4 cursor-zoom-in group"
                >
                  <img
                    src={selectedNeptiria.imageUrl}
                    alt={selectedNeptiria.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-cover md:object-contain rounded-2xl group-hover:scale-[1.03] duration-500 transition-all select-none"
                  />
                  
                  {/* Decorative digital scans overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14060b] via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-5 border border-rose-500/15 pointer-events-none rounded-xl flex flex-col justify-between p-2">
                    <span className="text-[9px] font-mono text-rose-500/80 tracking-widest uppercase">
                      THREAT_SIGHTING_STREAM_RE_04
                    </span>
                    <span className="text-[9px] font-mono text-rose-500/60 text-right uppercase">
                      HUD NETWORK LINK_STABLE
                    </span>
                  </div>
                  
                  {/* Zoom Micro hint badge */}
                  <div className="absolute bottom-4 right-4 bg-rose-950/90 text-rose-300 text-[10px] font-semibold px-3 py-1.5 rounded-lg border border-rose-500/30 flex items-center gap-1.5 backdrop-blur-sm shadow-md pointer-events-none group-hover:scale-105 transition-all">
                    <Search className="w-3.5 h-3.5 text-rose-400" />
                    <span>이미지 원본 고화질 확대 보기</span>
                  </div>
                </div>

                {/* Mech Text Details */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Title and Identification Headers */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3c131a] pb-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-black text-rose-500 px-2 py-0.5 bg-rose-950/60 rounded border border-rose-500/30 uppercase tracking-wider">
                          {selectedNeptiria.code}
                        </span>
                        <span className="text-xs font-bold text-rose-300">NEPTIRIA SPEC-SHEET</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-white tracking-wide">
                        {selectedNeptiria.name}
                      </h3>
                    </div>
                    <div className="bg-[#2a0e13] px-4.5 py-3 rounded-2xl border border-rose-900/50 flex flex-col items-center">
                      <span className="text-[9px] font-sans font-extrabold text-rose-400 tracking-wider block uppercase mb-1">COMBAT CLASS</span>
                      <span className="text-rose-400 font-mono font-semibold tracking-wide text-sm md:text-base">
                        {selectedNeptiria.combatRating}
                      </span>
                    </div>
                  </div>

                  {/* Classification and scale */}
                  <div className="bg-[#1c080f]/60 p-5 border border-rose-950 rounded-2xl text-xs md:text-sm space-y-4">
                    <div className="grid grid-cols-2 gap-4 border-b border-rose-950/60 pb-3">
                      <div>
                        <span className="text-rose-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">UNIT CLASSIFICATION</span>
                        <span className="text-white font-semibold text-sm">{selectedNeptiria.classification}</span>
                      </div>
                      <div>
                        <span className="text-rose-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">DIMENSIONS & VOLUME</span>
                        <span className="text-white font-semibold text-sm">{selectedNeptiria.size}</span>
                      </div>
                    </div>
                    {selectedNeptiria.capacity && (
                      <div className="border-b border-rose-950/60 pb-3">
                        <span className="text-rose-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">CARRYING CAPACITY (탑재량)</span>
                        <span className="text-[#f43f5e] font-mono font-bold text-sm md:text-base block mt-1">{selectedNeptiria.capacity}</span>
                      </div>
                    )}
                    {selectedNeptiria.achievements && (
                      <div className="border-b border-rose-950/60 pb-3">
                        <span className="text-rose-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">DESTROYED ASSETS RECORD (전과)</span>
                        <span className="text-white font-semibold text-xs md:text-sm block mt-1 leading-relaxed text-rose-300">{selectedNeptiria.achievements}</span>
                      </div>
                    )}
                  </div>

                  {/* Character/Mech description */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-rose-950 pb-2">
                      <Info className="w-4 h-4 text-rose-500" />
                      <span>기체 특성 및 기동 메커니즘 (FEATURES)</span>
                    </h4>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal bg-[#14060b]/40 p-4 rounded-2xl border border-rose-950/60">
                      {selectedNeptiria.features}
                    </p>
                  </div>

                  {/* Weapons Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2 border-b border-rose-950 pb-2">
                      <Zap className="w-4 h-4 text-rose-500" />
                      <span>장착 위상/물리 무장 모듈 (WEAPONS)</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedNeptiria.weapons.map((w, idx) => (
                        <div key={idx} className="bg-rose-950/20 border border-rose-900/30 p-3.5 rounded-xl flex flex-col justify-between">
                          <span className="text-[#f43f5e] font-bold text-xs md:text-sm block font-sans mb-1">{w.name}</span>
                          <span className="text-slate-400 text-xs leading-relaxed">{w.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Special Ability Section if exists */}
                  {selectedNeptiria.specialAbility && (
                    <div className="space-y-2 bg-[#2d0e14]/50 border border-rose-900/40 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#f43f5e] tracking-tight">
                        <Sparkles className="w-4 h-4 text-rose-500" />
                        <span>전장 특수 위협 기능 (SPECIAL ABILITY)</span>
                      </div>
                      <p className="text-xs md:text-sm text-rose-300 leading-relaxed font-medium">
                        {selectedNeptiria.specialAbility}
                      </p>
                    </div>
                  )}

                  {/* Disclaimer block */}
                  <div className="p-4 bg-rose-950/5 border border-rose-950/30 rounded-2xl flex items-start gap-3">
                    <Shield className="w-5 h-5 text-rose-500/80 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-rose-400 tracking-wider block font-mono uppercase">USDF EXTREME WARNING DATA</span>
                      <p className="text-[10px] text-[#94a3b8]/70 leading-normal">
                        해당 기량 정보는 넵티리아 전선과 고밀도 위상 공간 센서 마이크로 스트림에서 측정된 전술적 예측 지표입니다. 기체 조우 시 극도의 회피 및 기함 보조 화력 호출을 강력히 권고합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div> {/* Close Scrollable Content Outer Wrapper */}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DRX Mech Details Profile Modal (High Detail Analysis Panel) */}
      <AnimatePresence>
        {selectedDrx && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Dark blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDrx(null)}
              className="absolute inset-0 bg-[#02050a]/92 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl bg-[#030a14] border border-[#142d45] rounded-3xl shadow-[0_0_50px_rgba(0,229,255,0.15)] z-10 flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Dynamic glowing cyan bar decor */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00e5ff] via-[#0284c7] to-[#e0f2fe] z-30" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedDrx(null)}
                className="absolute right-5 top-5 text-slate-400 hover:text-white bg-slate-900/60 p-2.5 rounded-xl transition-all hover:scale-105 z-55 hover:bg-slate-800 border border-slate-800/60 cursor-pointer shadow-lg"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Scrollable Content Outer Wrapper */}
              <div className="overflow-y-auto no-scrollbar w-full flex-grow">
                {/* Mech Header Image Showcase */}
                <div
                  onClick={() => setIsZoomed(true)}
                  className="relative w-full h-80 md:h-96 bg-[#010408] flex-shrink-0 border-b border-cyan-900/40 overflow-hidden flex items-center justify-center p-4 cursor-zoom-in group"
                >
                  <img
                    src={selectedDrx.imageUrl}
                    alt={selectedDrx.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-cover md:object-contain rounded-2xl group-hover:scale-[1.03] duration-500 transition-all select-none"
                  />
                  
                  {/* Decorative digital scans overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030a14] via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-5 border border-cyan-500/15 pointer-events-none rounded-xl flex flex-col justify-between p-2">
                    <span className="text-[9px] font-mono text-cyan-500/80 tracking-widest uppercase">
                      DRX_SIGHTING_STREAM_RE_06
                    </span>
                    <span className="text-[9px] font-mono text-cyan-500/60 text-right uppercase">
                      HUD NETWORK LINK_STABLE
                    </span>
                  </div>
                  
                  {/* Zoom Micro hint badge */}
                  <div className="absolute bottom-4 right-4 bg-cyan-950/90 text-cyan-300 text-[10px] font-semibold px-3 py-1.5 rounded-lg border border-cyan-500/30 flex items-center gap-1.5 backdrop-blur-sm shadow-md pointer-events-none group-hover:scale-105 transition-all">
                    <Search className="w-3.5 h-3.5 text-cyan-400" />
                    <span>이미지 원본 고화질 확대 보기</span>
                  </div>
                </div>

                {/* Mech Text Details */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Title and Identification Headers */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#142a42] pb-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-black text-cyan-400 px-2 py-0.5 bg-cyan-950/60 rounded border border-cyan-500/30 uppercase tracking-wider">
                          {selectedDrx.code}
                        </span>
                        <span className="text-xs font-bold text-cyan-300">USDF DRX SPEC-SHEET</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-white tracking-wide">
                        {selectedDrx.name}
                      </h3>
                    </div>
                    {selectedDrx.pilot && (
                      <button
                        onClick={() => {
                          const pilotChar = findCharacterByDrx(selectedDrx);
                          if (pilotChar) {
                            setSelectedDrx(null);
                            setSelectedChar(pilotChar);
                          }
                        }}
                        className="bg-[#0b1b30] px-4.5 py-3 rounded-2xl border border-cyan-900/50 hover:border-cyan-400/50 hover:bg-[#0b1b30]/80 transition-all cursor-pointer flex flex-col items-center group/pilot text-center"
                        title={`${selectedDrx.pilot} 파일럿 상세 프로필 보기`}
                      >
                        <span className="text-[9px] font-sans font-extrabold text-cyan-400 tracking-wider block uppercase mb-1 flex items-center gap-1 justify-center">
                          DESIGNATED PILOT <ChevronRight className="w-3 h-3 text-cyan-400 group-hover/pilot:translate-x-0.5 transition-transform" />
                        </span>
                        <span className="text-[#00e5ff] font-mono font-bold tracking-wide text-sm md:text-base group-hover/pilot:underline">
                          {selectedDrx.pilot}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Classification and scale */}
                  <div className="bg-[#061224]/60 p-5 border border-cyan-950 rounded-2xl text-xs md:text-sm space-y-4">
                    <div className="grid grid-cols-2 gap-4 border-b border-cyan-950/60 pb-3">
                      <div>
                        <span className="text-cyan-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">UNIT CLASSIFICATION</span>
                        <span className="text-white font-semibold text-sm">{selectedDrx.classType}</span>
                      </div>
                      <div>
                        <span className="text-cyan-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">DIMENSIONS & VOLUME</span>
                        <span className="text-white font-semibold text-sm">{selectedDrx.specs}</span>
                      </div>
                    </div>
                    {(selectedDrx.material || selectedDrx.style || selectedDrx.interface) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-cyan-950/60 pb-3">
                        {selectedDrx.material && (
                          <div>
                            <span className="text-cyan-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">FRAME / MATERIAL</span>
                            <span className="text-white font-semibold text-sm">{selectedDrx.material}</span>
                          </div>
                        )}
                        {selectedDrx.height && (
                          <div>
                            <span className="text-cyan-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">HEIGHT (전고)</span>
                            <span className="text-white font-semibold text-sm">{selectedDrx.height}</span>
                          </div>
                        )}
                        {selectedDrx.style && (
                          <div className="sm:col-span-2">
                            <span className="text-cyan-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">COMBAT STYLE (전투 스타일)</span>
                            <span className="text-white font-semibold text-sm">{selectedDrx.style}</span>
                          </div>
                        )}
                        {selectedDrx.interface && (
                          <div className="sm:col-span-2">
                            <span className="text-cyan-500 text-[10px] block font-extrabold mb-1 tracking-wider uppercase">NEURAL INTERFACE SYSTEM (조종 인터페이스)</span>
                            <span className="text-white font-semibold text-sm">{selectedDrx.interface}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Character/Mech description */}
                  {selectedDrx.notes && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-cyan-950 pb-2">
                        <Info className="w-4 h-4 text-cyan-500" />
                        <span>기체 특징 및 해설 (SPECIFICATION NOTES)</span>
                      </h4>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal bg-[#041124]/40 p-4 rounded-2xl border border-cyan-950/60">
                        {selectedDrx.notes}
                      </p>
                    </div>
                  )}

                  {/* Weapons Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2 border-b border-cyan-950 pb-2">
                      <Zap className="w-4 h-4 text-cyan-500" />
                      <span>기본 탑재 위상/물리 무장 모듈 (WEAPONS SYSTEM)</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedDrx.weapons.map((w, idx) => (
                        <div key={idx} className="bg-cyan-950/20 border border-cyan-900/30 p-3.5 rounded-xl flex flex-col justify-between">
                          <span className="text-[#00e5ff] font-bold text-xs md:text-sm block font-sans mb-1">{w.name}</span>
                          <span className="text-slate-400 text-xs leading-relaxed">{w.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Equipment/Defense system */}
                  {selectedDrx.equipment && selectedDrx.equipment.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2 border-b border-cyan-950 pb-2">
                        <Shield className="w-4 h-4 text-cyan-500" />
                        <span>장비 및 방어 체계 (EQUIPMENT & DEFENSE)</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedDrx.equipment.map((e, idx) => (
                          <div key={idx} className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-xl flex flex-col justify-between">
                            <span className="text-slate-200 font-bold text-xs md:text-sm block font-sans mb-1">{e.name}</span>
                            <span className="text-slate-400 text-xs leading-relaxed">{e.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Disclaimer block */}
                  <div className="p-4 bg-cyan-950/5 border border-cyan-950/30 rounded-2xl flex items-start gap-3">
                    <Shield className="w-5 h-5 text-cyan-500/80 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-cyan-400 tracking-wider block font-mono uppercase">USDF DEFENSIVE WEAPON DATA SPEC</span>
                      <p className="text-[10px] text-[#94a3b8]/70 leading-normal">
                        해당 기량 정보는 아르카디아 관제 센터 및 에테리온-06 특무시험비행대의 운용 라이프 사이클에서 공식 정비/인정된 전략 물리 지표입니다. 인가 보조 하에 전투 가동 시 우수 협업 기량 발휘를 기대할 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div> {/* Close Scrollable Content Outer Wrapper */}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* High-Resolution Portrait Zoom Modal (LightBox) */}
      <AnimatePresence>
        {isZoomed && (selectedChar || selectedNeptiria || selectedDrx) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/98 flex flex-col items-center justify-center p-4 cursor-zoom-out select-none"
            onClick={() => setIsZoomed(false)}
          >
            {/* Top detailed title element */}
            <div className="absolute top-6 left-6 text-left selection:bg-transparent pointer-events-none hidden sm:block">
              <span className={`text-[10px] font-mono tracking-widest font-black block mb-1 ${selectedNeptiria ? 'text-[#f43f5e]' : 'text-[#00e5ff]'}`}>
                SYSTEM_PORTRAIT_HQ_STREAM // {(selectedChar ? selectedChar.id : selectedNeptiria ? selectedNeptiria.id : selectedDrx?.id || '').toUpperCase()}
              </span>
              <h4 className="text-base font-bold text-white font-sans">
                {selectedChar ? selectedChar.name : selectedNeptiria ? selectedNeptiria.name : selectedDrx?.name} — 고화질 초상 가공 화상 데이터
              </h4>
            </div>

            {/* Top Close Button */}
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute right-6 top-6 text-slate-355 hover:text-white bg-slate-900/60 p-3 rounded-full transition-all hover:scale-105 z-50 border border-slate-800 pointer-events-auto shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* HQ Image Container */}
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              className="relative max-w-full max-h-[82vh] flex items-center justify-center"
            >
              <img
                src={selectedChar ? selectedChar.imageUrl : selectedNeptiria ? selectedNeptiria.imageUrl : selectedDrx?.imageUrl}
                alt={selectedChar ? selectedChar.name : selectedNeptiria ? selectedNeptiria.name : selectedDrx?.name}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl"
              />
            </motion.div>

            {/* Bottom guideline text */}
            <span className="absolute bottom-6 text-[10px] sm:text-xs font-semibold text-slate-500 tracking-widest pointer-events-none">
              임의 화면 공간을 탭하십시오 // CLICK ANYWHERE TO EXIT REPORT
            </span>
          </motion.div>
        )}

        {selectedWorldImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/98 flex flex-col items-center justify-center p-4 cursor-zoom-out select-none"
            onClick={() => setSelectedWorldImage(null)}
          >
            {/* Top detailed title element */}
            <div className="absolute top-6 left-6 text-left selection:bg-transparent pointer-events-none hidden sm:block">
              <span className="text-[10px] font-mono tracking-widest font-black block mb-1 text-[#00e5ff]">
                SYSTEM_WORLD_HQ_STREAM // {selectedWorldImage.subtitle}
              </span>
              <h4 className="text-base font-bold text-white font-sans">
                {selectedWorldImage.title} — 고화질 세계관 화상 데이터
              </h4>
            </div>

            {/* Top Close Button with Accessible Labels */}
            <button
              onClick={() => setSelectedWorldImage(null)}
              className="absolute right-6 top-6 text-slate-300 hover:text-white bg-slate-900/60 p-3 rounded-full transition-all hover:scale-105 z-50 border border-slate-800 pointer-events-auto shadow-md cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>

            {/* HQ Image Container */}
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              className="relative max-w-full max-h-[82vh] flex items-center justify-center"
            >
              <img
                src={selectedWorldImage.url}
                alt={selectedWorldImage.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl"
              />
            </motion.div>

            {/* Bottom guideline text */}
            <span className="absolute bottom-6 text-[10px] sm:text-xs font-semibold text-slate-500 tracking-widest pointer-events-none">
              임의 화면 공간을 탭하십시오 // CLICK ANYWHERE TO EXIT REPORT
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
