import { jwtVerify } from 'jose';
import type { JwtPayload } from '@/shared/types';

const getSecret = () => new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-key');

export async function verifyToken(token: string): Promise<JwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as unknown as JwtPayload;
  } catch {
    return null;
  }
}
