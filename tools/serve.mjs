// Serves a folder on this computer only. node tools/serve.mjs [folder] [port]
import path from 'node:path'; import { serve } from './page.mjs';
const [, , dir = '.', port = '8765'] = process.argv; const s = await serve(path.resolve(dir), Number(port)); console.log('Open ' + s.url);
