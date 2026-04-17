import type { Request, Response } from 'express';
import { getSecret } from '#airo/secrets';
// @ts-ignore - CommonJS module
import pkg from 'agora-token';
const { RtcTokenBuilder, RtcRole } = pkg;

export default async function handler(req: Request, res: Response) {
  try {
    const appId = getSecret('AGORA_APP_ID');
    const appCertificate = getSecret('AGORA_APP_CERTIFICATE');

    if (!appId || !appCertificate) {
      return res.status(500).json({ error: 'Agora credentials not configured' });
    }

    // Ensure they're strings
    const appIdStr = String(appId);
    const appCertStr = String(appCertificate);

    // Get channel name and uid from query params
    const channelName = req.query.channel as string;
    const uidParam = req.query.uid as string | undefined;
    const uid = uidParam ? parseInt(uidParam, 10) : 0;
    const role = req.query.role === 'audience' ? RtcRole.SUBSCRIBER : RtcRole.PUBLISHER;

    if (!channelName) {
      return res.status(400).json({ error: 'Channel name is required' });
    }

    // Token expires in 24 hours
    const expirationTimeInSeconds = 86400;
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const tokenExpire = expirationTimeInSeconds;
    const privilegeExpire = currentTimestamp + expirationTimeInSeconds;

    // Build the token
    const token = RtcTokenBuilder.buildTokenWithUid(
      appIdStr,
      appCertStr,
      channelName,
      uid,
      role,
      tokenExpire,
      privilegeExpire
    );

    res.json({ appId: appIdStr, token });
  } catch (error) {
    console.error('Token generation error:', error);
    res.status(500).json({ error: 'Failed to generate token', message: String(error) });
  }
}
