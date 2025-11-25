import React, { useState } from 'react';
import { 
  Trophy, 
  Users, 
  Calendar, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  Shield, 
  Activity,
  MessageSquare,
  MapPin
} from 'lucide-react';

// --- Components ---

const Navbar = ({ toggleMenu, isMenuOpen }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f1020]/95 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-yellow-400 p-2 rounded-lg">
            <Activity className="h-6 w-6 text-black" />
          </div>
          <span className="text-xl md:text-2xl font-bold text-white tracking-tight">LOCALLEAGUE<span className="text-yellow-400">.IO</span></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#league" className="text-gray-300 hover:text-white transition-colors">The League</a>
          <a href="#fixtures" className="text-gray-300 hover:text-white transition-colors">Fixtures</a>
          <a href="#community" className="text-gray-300 hover:text-white transition-colors">Community</a>
          <button className="bg-transparent border border-white/20 text-white px-5 py-2 rounded-full hover:bg-white/10 transition-all">
            Log In
          </button>
          <button className="bg-yellow-400 text-black font-bold px-6 py-2 rounded-full hover:bg-yellow-300 transition-all shadow-[0_0_15px_rgba(250,204,21,0.3)]">
            Join Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Dropdown */}
    {isMenuOpen && (
      <div className="md:hidden bg-[#1a1c2e] border-t border-white/10 px-4 pt-2 pb-6 absolute w-full shadow-2xl animate-in slide-in-from-top-2">
        <div className="flex flex-col space-y-2 mt-2">
          <a href="#league" className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all" onClick={toggleMenu}>The League</a>
          <a href="#fixtures" className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all" onClick={toggleMenu}>Fixtures</a>
          <a href="#community" className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all" onClick={toggleMenu}>Community</a>
          <div className="h-px bg-white/10 my-2"></div>
          <button className="w-full text-left text-gray-300 hover:text-white px-4 py-3 rounded-lg">Log In</button>
          <button className="w-full bg-yellow-400 text-black font-bold py-3 rounded-lg shadow-lg">Join Now</button>
        </div>
      </div>
    )}
  </nav>
);

const Hero = () => {
  return (
    <div className="relative pt-28 pb-16 lg:pt-20 min-h-[100dvh] lg:min-h-screen flex items-center overflow-hidden bg-[#0a0b14]">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-600/20 rounded-full blur-[80px] md:blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-2 gap-12 lg:gap-12 items-center">
        
        {/* Text Content */}
        <div className="text-left space-y-6">
          
          {/* League Identifier Badge */}
          <div className="flex flex-wrap items-center gap-2 text-yellow-400 mb-2">
            <MapPin className="h-4 w-4 md:h-5 md:w-5" />
            <span className="font-bold tracking-widest uppercase text-xs md:text-sm">Current Region: KZN North</span>
          </div>

          {/* Current League Name */}
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-wide border-l-4 border-yellow-400 pl-4">
            JOZINI SOCCER LEAGUE
          </h2>

          <div className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 rounded-full px-4 py-2 md:px-6 md:py-3 backdrop-blur-sm mt-4 w-fit">
            <span className="flex h-2 w-2 md:h-3 md:w-3 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm md:text-lg text-white font-semibold">Registration Open for 2026 Season</span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mt-2">
            THE GAME IS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
              YOURS TO OWN
            </span>
          </h1>
          
          <p className="text-base md:text-xl text-gray-400 max-w-xl leading-relaxed">
            Join the first-of-its-kind community driven soccer league. Manage your team, vote on league rules, and compete for the grand prize.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button className="group relative px-8 py-4 bg-yellow-400 text-black font-bold text-lg rounded-full hover:bg-yellow-300 transition-all flex items-center justify-center">
              Register Team
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              {/* Button Glow */}
              <div className="absolute inset-0 rounded-full bg-yellow-400 blur-lg opacity-40 group-hover:opacity-60 transition-opacity -z-10"></div>
            </button>
            <button className="px-8 py-4 bg-white/5 text-white border border-white/10 font-semibold text-lg rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
              View Rules
            </button>
          </div>

          {/* Prize Money Badge */}
          <div className="mt-8 inline-block w-full sm:w-auto">
            <div className="flex items-center space-x-4 bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-white/10 p-4 rounded-2xl backdrop-blur-md">
              <div className="bg-yellow-400/20 p-3 rounded-xl">
                <Trophy className="h-6 w-6 md:h-8 md:w-8 text-yellow-400" />
              </div>
              <div>
                <p className="text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">Overall Winner Takes</p>
                <p className="text-2xl md:text-3xl font-bold text-white">R 50,000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual/Card - Now visible on mobile, stacked */}
        <div className="relative mt-8 lg:mt-0 px-2 md:px-0">
             {/* Decorative Elements around image */}
             <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-400 rounded-full blur-[60px] opacity-40"></div>
             
             <div className="relative bg-[#131526] border border-white/10 rounded-3xl p-6 shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-all duration-500">
                {/* Mock Player Card / Feature Highlight */}
                <div className="absolute top-6 right-6 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                  LIVE
                </div>
                
                <div className="space-y-6">
                    <div className="flex items-center space-x-4 mb-8">
                        <div className="h-16 w-16 bg-gradient-to-tr from-gray-700 to-gray-600 rounded-full border-2 border-yellow-400 flex items-center justify-center shrink-0">
                            <Users className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg md:text-xl">FC Community</h3>
                            <p className="text-gray-400 text-sm md:text-base">Jozini Premier Div</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <p className="text-gray-400 text-xs md:text-sm">Next Match</p>
                            <p className="text-white font-bold mt-1 text-sm md:text-base">Vs. Dynamos</p>
                            <p className="text-yellow-400 text-xs mt-2">Sat, 14:00</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <p className="text-gray-400 text-xs md:text-sm">League Pos</p>
                            <p className="text-white font-bold mt-1 text-sm md:text-base">#1 Rank</p>
                            <p className="text-green-400 text-xs mt-2 flex items-center">
                                <span className="w-2 h-2 bg-green-400 rounded-full mr-1"></span>
                                Qualified
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-xl mt-4 cursor-pointer hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-center text-black">
                            <div>
                                <p className="font-bold text-base md:text-lg">Season 1 Pass</p>
                                <p className="text-[10px] md:text-xs opacity-80">Unlock exclusive stats & voting rights</p>
                            </div>
                            <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
                        </div>
                    </div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Users className="h-6 w-6 text-yellow-400" />,
      title: "Community Owned",
      desc: "Decisions aren't made in a boardroom. They're made by you. Vote on rules, schedules, and fines."
    },
    {
      icon: <Shield className="h-6 w-6 text-blue-400" />,
      title: "Professional Standards",
      desc: "Licensed referees, high-quality pitches, and full medical support at every single game."
    },
    {
      icon: <Activity className="h-6 w-6 text-purple-400" />,
      title: "Live Stats & Data",
      desc: "Track every pass, goal, and tackle. Our app provides professional-grade analytics for every player."
    },
    {
      icon: <Trophy className="h-6 w-6 text-green-400" />,
      title: "Massive Rewards",
      desc: "Weekly prizes, Man of the Match awards, and the grand R 50,000 season winner take all."
    }
  ];

  return (
    <div className="bg-[#0a0b14] py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6">More Than Just A League</h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
                    We are bridging the gap between Sunday league fun and professional execution. 
                    Experience football the way it was meant to be played.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {features.map((feature, index) => (
                    <div key={index} className="bg-[#131526] p-6 md:p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors group">
                        <div className="bg-white/5 w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                            {feature.icon}
                        </div>
                        <h3 className="text-white text-lg md:text-xl font-bold mb-2 md:mb-3">{feature.title}</h3>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

const PrizeSection = () => (
    <div className="bg-[#0f1020] py-16 md:py-20 border-y border-white/5 relative overflow-hidden">
        {/* Background glow for emphasis */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-blue-900/20 to-purple-900/20 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <div className="inline-block mb-4">
                <Star className="h-10 w-10 md:h-12 md:w-12 text-yellow-400 mx-auto animate-spin-slow fill-current" />
            </div>
            <h2 className="text-3xl md:text-6xl font-black text-white mb-4 md:mb-6 uppercase tracking-wider">
                R 50,000 Cash Prize
            </h2>
            <p className="text-base md:text-xl text-gray-300 mb-8 md:mb-10">
                The stakes have never been higher. Assemble your squad, climb the ranks, and claim the ultimate reward.
            </p>
            <button className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-bold py-3 px-8 md:py-4 md:px-10 rounded-full transition-all text-base md:text-lg uppercase tracking-wide">
                See Prize Breakdown
            </button>
        </div>
    </div>
);

const Sponsors = () => (
  <div className="bg-[#05060a] py-16 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h3 className="text-white font-bold text-xl md:text-2xl opacity-80 uppercase tracking-widest">Official Partners</h3>
        <div className="h-1 w-12 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
      </div>
      
      <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
        {/* Sponsor 1: Kuyeza */}
        <div className="group flex items-center space-x-3 bg-white/5 px-6 py-4 rounded-xl border border-white/5 hover:border-purple-500/50 transition-all cursor-pointer hover:bg-white/10 w-full sm:w-auto justify-center">
            <div className="h-10 w-10 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white">K</div>
            <span className="text-gray-300 font-bold text-lg group-hover:text-white transition-colors">KUYEZA Ent.</span>
        </div>

        {/* Sponsor 2: Spar */}
        <div className="group bg-white/5 px-8 py-5 rounded-xl border border-white/5 hover:border-red-500/50 transition-all cursor-pointer hover:bg-white/10 w-full sm:w-auto flex justify-center">
             <span className="text-2xl font-black text-gray-300 group-hover:text-red-500 italic tracking-tighter transition-colors">SPAR</span>
        </div>

        {/* Sponsor 3: Ali Hardware */}
        <div className="group flex flex-col justify-center bg-white/5 px-8 py-3 rounded-xl border border-white/5 hover:border-yellow-400/50 transition-all cursor-pointer hover:bg-white/10 h-[76px] w-full sm:w-auto items-center sm:items-start">
             <span className="text-lg font-bold text-gray-300 leading-none group-hover:text-white">ALI</span>
             <span className="text-xs text-yellow-500 font-bold tracking-widest uppercase">HARDWARE</span>
        </div>

        {/* Sponsor 4: Municipality */}
        <div className="group flex items-center space-x-3 bg-white/5 px-6 py-4 rounded-xl border border-white/5 hover:border-blue-400/50 transition-all cursor-pointer hover:bg-white/10 w-full sm:w-auto justify-center">
            <Shield className="h-8 w-8 text-gray-500 group-hover:text-blue-400 transition-colors" />
            <div className="text-left">
                <span className="block text-xs text-gray-500 uppercase font-bold">Jozini</span>
                <span className="block text-gray-300 font-bold leading-none group-hover:text-white">Municipality</span>
            </div>
        </div>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-[#05060a] py-12 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="h-6 w-6 text-yellow-400" />
            <span className="text-xl font-bold text-white">LOCALLEAGUE.IO</span>
          </div>
          <p className="text-gray-500 max-w-sm text-sm md:text-base">
            The first community-driven soccer league platform. Built for players, managed by fans.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4">Platform</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li className="hover:text-yellow-400 cursor-pointer">Register Team</li>
            <li className="hover:text-yellow-400 cursor-pointer">Live Scores</li>
            <li className="hover:text-yellow-400 cursor-pointer">League Table</li>
            <li className="hover:text-yellow-400 cursor-pointer">Player Stats</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li className="hover:text-yellow-400 cursor-pointer">Rules & Regulations</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact Us</li>
            <li className="hover:text-yellow-400 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-yellow-400 cursor-pointer">Terms of Service</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
        © 2025 LocalLeague.io. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-[#0a0b14] font-sans selection:bg-yellow-400 selection:text-black">
      <Navbar toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      
      <main>
        <Hero />
        <Features />
        <PrizeSection />
        <Sponsors />
      </main>

      <Footer />

      {/* Floating Chat/Support Button */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40">
        <button 
          onClick={() => setShowChat(!showChat)}
          className="bg-yellow-400 text-black p-3 md:p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
        >
          {showChat ? <X size={24} /> : <MessageSquare size={24} />}
        </button>
      </div>

      {/* Mock Chat Window */}
      {showChat && (
        <div className="fixed bottom-20 right-4 md:bottom-24 md:right-6 w-[calc(100vw-2rem)] md:w-80 bg-[#1a1c2e] border border-white/10 rounded-2xl shadow-2xl p-4 z-40 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
            <h3 className="text-white font-bold">Community Chat</h3>
            <span className="text-green-400 text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400"></span> Online
            </span>
          </div>
          <div className="h-48 overflow-y-auto space-y-3 mb-4 text-sm">
             <div className="bg-white/5 p-2 rounded-lg rounded-tl-none">
                <p className="text-gray-300">Welcome to LocalLeague.io! How can we help you register?</p>
             </div>
          </div>
          <input 
            type="text" 
            placeholder="Type a message..." 
            className="w-full bg-[#0a0b14] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400"
          />
        </div>
      )}
    </div>
  );
};

export default App;
