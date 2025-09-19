import React from 'react';
import { useEffect, useRef } from 'react';

interface LottieAnimationProps {
  src: string;
  className?: string;
}

export function LottieAnimation({ src, className = "" }: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const isDotLottie = src.trim().toLowerCase().endsWith('.lottie');

  useEffect(() => {
    if (isDotLottie) return; // handled by web component render path

    let animationInstance: any = null;

    const loadLottie = async () => {
      try {
        const lottie = await import('lottie-web');
        
        if (containerRef.current) {
          animationInstance = lottie.default.loadAnimation({
            container: containerRef.current,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: src,
          });
        }
      } catch (error) {
        console.error('Error loading Lottie animation:', error);
      }
    };

    loadLottie();

    return () => {
      if (animationInstance) {
        animationInstance.destroy();
      }
    };
  }, [src, isDotLottie]);

  if (isDotLottie) {
    // Lazy-load the dotlottie web component definition once
    // This import registers the custom element globally when evaluated
    // We intentionally don't await it here to avoid SSR/CSR hydration issues
    import('@dotlottie/player-component');

    return (
      <dotlottie-player
        src={src}
        autoplay
        loop
        style={{ width: '100%', height: '100%' }}
        className={className}
      />
    ) as any;
  }

  return <div ref={containerRef} className={className} />;
}