export function BrainGraphic() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        width="400"
        height="400"
        viewBox="0 0 400 400"
        className="w-full h-full max-w-md animate-pulse"
        style={{ filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.4))' }}
      >
        {/* Neural network nodes */}
        <g className="opacity-80">
          {/* Layer 1 */}
          <circle cx="80" cy="100" r="8" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0s' }} />
          <circle cx="80" cy="150" r="6" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
          <circle cx="80" cy="200" r="7" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          <circle cx="80" cy="250" r="5" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          <circle cx="80" cy="300" r="6" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
          
          {/* Layer 2 */}
          <circle cx="150" cy="120" r="10" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.1s' }} />
          <circle cx="150" cy="180" r="8" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
          <circle cx="150" cy="240" r="9" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <circle cx="150" cy="280" r="7" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
          
          {/* Layer 3 */}
          <circle cx="220" cy="110" r="7" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
          <circle cx="220" cy="160" r="11" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          <circle cx="220" cy="210" r="8" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          <circle cx="220" cy="260" r="6" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
          <circle cx="220" cy="300" r="9" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '1s' }} />
          
          {/* Layer 4 */}
          <circle cx="290" cy="140" r="8" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
          <circle cx="290" cy="200" r="10" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <circle cx="290" cy="250" r="7" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
          
          {/* Output layer */}
          <circle cx="350" cy="190" r="12" fill="url(#gradient1)" className="animate-pulse" style={{ animationDelay: '0.9s' }} />
          <circle cx="350" cy="230" r="10" fill="url(#gradient2)" className="animate-pulse" style={{ animationDelay: '1.1s' }} />
        </g>
        
        {/* Neural connections */}
        <g className="opacity-60" stroke="url(#gradient1)" strokeWidth="1.5" fill="none">
          {/* Layer 1 to 2 connections */}
          <line x1="88" y1="100" x2="142" y2="120" className="animate-pulse" style={{ animationDelay: '0.1s' }} />
          <line x1="88" y1="150" x2="142" y2="120" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
          <line x1="88" y1="150" x2="142" y2="180" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <line x1="88" y1="200" x2="142" y2="180" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
          <line x1="88" y1="200" x2="142" y2="240" className="animate-pulse" style={{ animationDelay: '0.9s' }} />
          <line x1="88" y1="250" x2="142" y2="240" className="animate-pulse" style={{ animationDelay: '1.1s' }} />
          <line x1="88" y1="250" x2="142" y2="280" className="animate-pulse" style={{ animationDelay: '1.3s' }} />
          <line x1="88" y1="300" x2="142" y2="280" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
          
          {/* Layer 2 to 3 connections */}
          <line x1="158" y1="120" x2="212" y2="110" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
          <line x1="158" y1="120" x2="212" y2="160" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          <line x1="158" y1="180" x2="212" y2="160" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          <line x1="158" y1="180" x2="212" y2="210" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
          <line x1="158" y1="240" x2="212" y2="210" className="animate-pulse" style={{ animationDelay: '1s' }} />
          <line x1="158" y1="240" x2="212" y2="260" className="animate-pulse" style={{ animationDelay: '1.2s' }} />
          <line x1="158" y1="280" x2="212" y2="260" className="animate-pulse" style={{ animationDelay: '1.4s' }} />
          <line x1="158" y1="280" x2="212" y2="300" className="animate-pulse" style={{ animationDelay: '1.6s' }} />
          
          {/* Layer 3 to 4 connections */}
          <line x1="228" y1="110" x2="282" y2="140" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
          <line x1="228" y1="160" x2="282" y2="140" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <line x1="228" y1="160" x2="282" y2="200" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
          <line x1="228" y1="210" x2="282" y2="200" className="animate-pulse" style={{ animationDelay: '0.9s' }} />
          <line x1="228" y1="210" x2="282" y2="250" className="animate-pulse" style={{ animationDelay: '1.1s' }} />
          <line x1="228" y1="260" x2="282" y2="250" className="animate-pulse" style={{ animationDelay: '1.3s' }} />
          <line x1="228" y1="300" x2="282" y2="250" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
          
          {/* Layer 4 to output connections */}
          <line x1="298" y1="140" x2="342" y2="190" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          <line x1="298" y1="200" x2="342" y2="190" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          <line x1="298" y1="200" x2="342" y2="230" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
          <line x1="298" y1="250" x2="342" y2="230" className="animate-pulse" style={{ animationDelay: '1s' }} />
        </g>
        
        {/* Glowing brain outline */}
        <g className="opacity-70" stroke="url(#gradient2)" strokeWidth="2" fill="none">
          <path d="M 100 80 Q 120 60 150 70 Q 180 60 210 80 Q 240 70 270 90 Q 300 100 320 130 Q 330 160 320 190 Q 310 220 290 240 Q 270 260 240 270 Q 210 280 180 275 Q 150 270 120 250 Q 100 230 90 200 Q 85 170 90 140 Q 95 110 100 80 Z" 
                className="animate-pulse" 
                style={{ 
                  filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.6))',
                  animationDelay: '0.5s' 
                }} />
        </g>
        
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#8B5CF6', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#8B5CF6', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Additional glowing effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
    </div>
  );
}