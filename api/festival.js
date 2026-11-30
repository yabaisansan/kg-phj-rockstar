// Vercel 함수: /api/festival (실제 처리는 server/routes.mjs)
import { serveApi } from '../server/routes.mjs';

export default function handler(req, res) {
  return serveApi(req, res, '/api/festival');
}
