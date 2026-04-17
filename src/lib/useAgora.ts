import { useEffect, useRef, useState, useCallback } from 'react';
import AgoraRTC, {
  type IAgoraRTCClient,
  type ICameraVideoTrack,
  type IMicrophoneAudioTrack,
  type IRemoteVideoTrack,
  type IRemoteAudioTrack,
} from 'agora-rtc-sdk-ng';

export type AgoraRole = 'host' | 'audience';

export interface RemoteUser {
  uid: string | number;
  videoTrack?: IRemoteVideoTrack;
  audioTrack?: IRemoteAudioTrack;
}

interface UseAgoraOptions {
  channel: string;
  role: AgoraRole;
  uid?: number;
}

interface UseAgoraReturn {
  joined: boolean;
  joining: boolean;
  error: string | null;
  localVideoTrack: ICameraVideoTrack | null;
  localAudioTrack: IMicrophoneAudioTrack | null;
  remoteUsers: RemoteUser[];
  join: () => Promise<void>;
  leave: () => Promise<void>;
  toggleMic: () => Promise<void>;
  toggleCamera: () => Promise<void>;
  micEnabled: boolean;
  cameraEnabled: boolean;
}

export function useAgora({ channel, role, uid }: UseAgoraOptions): UseAgoraReturn {
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localVideoTrack, setLocalVideoTrack] = useState<ICameraVideoTrack | null>(null);
  const [localAudioTrack, setLocalAudioTrack] = useState<IMicrophoneAudioTrack | null>(null);
  const [remoteUsers, setRemoteUsers] = useState<RemoteUser[]>([]);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);

  const join = useCallback(async () => {
    if (joined || joining) return;
    setJoining(true);
    setError(null);

    try {
      // Fetch token from backend
      const res = await fetch(`/api/agora/token?channel=${encodeURIComponent(channel)}&role=${role}&uid=${uid ?? 0}`);
      const { appId, token } = await res.json();

      if (!appId) throw new Error('Agora App ID not configured');
      if (!token) throw new Error('Failed to generate Agora token');

      // Create client
      const client = AgoraRTC.createClient({
        mode: 'live',
        codec: 'vp8',
      });
      clientRef.current = client;

      // Set role
      await client.setClientRole(role === 'host' ? 'host' : 'audience');

      // Subscribe to remote user events
      client.on('user-published', async (user, mediaType) => {
        await client.subscribe(user, mediaType);
        setRemoteUsers((prev) => {
          const existing = prev.find((u) => u.uid === user.uid);
          if (existing) {
            return prev.map((u) =>
              u.uid === user.uid
                ? {
                    ...u,
                    videoTrack: mediaType === 'video' ? user.videoTrack : u.videoTrack,
                    audioTrack: mediaType === 'audio' ? user.audioTrack : u.audioTrack,
                  }
                : u
            );
          }
          return [
            ...prev,
            {
              uid: user.uid,
              videoTrack: mediaType === 'video' ? user.videoTrack : undefined,
              audioTrack: mediaType === 'audio' ? user.audioTrack : undefined,
            },
          ];
        });
        if (mediaType === 'audio') {
          user.audioTrack?.play();
        }
      });

      client.on('user-unpublished', (user, mediaType) => {
        setRemoteUsers((prev) =>
          prev.map((u) =>
            u.uid === user.uid
              ? {
                  ...u,
                  videoTrack: mediaType === 'video' ? undefined : u.videoTrack,
                  audioTrack: mediaType === 'audio' ? undefined : u.audioTrack,
                }
              : u
          )
        );
      });

      client.on('user-left', (user) => {
        setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
      });

      // Join channel
      await client.join(appId, channel, token, uid ?? null);

      // If host, publish local tracks
      if (role === 'host') {
        const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks(
          { encoderConfig: 'music_standard' },
          { encoderConfig: '720p_2' }
        );
        setLocalAudioTrack(audioTrack);
        setLocalVideoTrack(videoTrack);
        await client.publish([audioTrack, videoTrack]);
      }

      setJoined(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to join stream');
      console.error('Agora join error:', err);
    } finally {
      setJoining(false);
    }
  }, [channel, role, uid, joined, joining]);

  const leave = useCallback(async () => {
    if (!clientRef.current) return;
    localVideoTrack?.stop();
    localVideoTrack?.close();
    localAudioTrack?.stop();
    localAudioTrack?.close();
    setLocalVideoTrack(null);
    setLocalAudioTrack(null);
    setRemoteUsers([]);
    await clientRef.current.leave();
    clientRef.current = null;
    setJoined(false);
  }, [localVideoTrack, localAudioTrack]);

  const toggleMic = useCallback(async () => {
    if (!localAudioTrack) return;
    await localAudioTrack.setEnabled(!micEnabled);
    setMicEnabled((v) => !v);
  }, [localAudioTrack, micEnabled]);

  const toggleCamera = useCallback(async () => {
    if (!localVideoTrack) return;
    await localVideoTrack.setEnabled(!cameraEnabled);
    setCameraEnabled((v) => !v);
  }, [localVideoTrack, cameraEnabled]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (clientRef.current) {
        localVideoTrack?.stop();
        localVideoTrack?.close();
        localAudioTrack?.stop();
        localAudioTrack?.close();
        clientRef.current.leave().catch(() => {});
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    joined,
    joining,
    error,
    localVideoTrack,
    localAudioTrack,
    remoteUsers,
    join,
    leave,
    toggleMic,
    toggleCamera,
    micEnabled,
    cameraEnabled,
  };
}
