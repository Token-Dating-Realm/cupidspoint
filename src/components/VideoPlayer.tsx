import { useEffect, useRef } from 'react';
import type { ICameraVideoTrack, IRemoteVideoTrack } from 'agora-rtc-sdk-ng';

interface VideoPlayerProps {
  videoTrack: ICameraVideoTrack | IRemoteVideoTrack | null | undefined;
  className?: string;
  muted?: boolean;
}

export default function VideoPlayer({ videoTrack, className = '', muted = false }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !videoTrack) return;
    videoTrack.play(containerRef.current);
    return () => {
      videoTrack.stop();
    };
  }, [videoTrack]);

  return (
    <div
      ref={containerRef}
      className={`bg-black overflow-hidden ${className}`}
      style={{ position: 'relative' }}
    />
  );
}
