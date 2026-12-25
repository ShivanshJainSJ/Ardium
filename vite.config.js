import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', () => {
          const send = (status, body) => {
            res.statusCode = status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(body));
          };

          let data = {};
          try {
            data = JSON.parse(raw || '{}');
          } catch {
            send(400, { ok: false, message: 'Invalid request body.' });
            return;
          }

          if (data.botcheck && String(data.botcheck).trim().length > 0) {
            send(400, { ok: false, message: 'Spam check failed.' });
            return;
          }

          const fullName = String(data.fullName || '').trim();
          const email = String(data.email || '').trim();
          const serviceCategory = String(data.serviceCategory || 'Not Sure Yet / Other').trim();
          const description = String(data.description || '').trim();

          if (fullName.length < 2) {
            send(400, { ok: false, message: 'Please enter your full name.' });
            return;
          }
          if (!EMAIL_RE.test(email)) {
            send(400, { ok: false, message: 'Please enter a valid email address.' });
            return;
          }
          if (description.length < 10) {
            send(400, {
              ok: false,
              message: 'Please provide a brief description (at least 10 characters).',
            });
            return;
          }

          const submittedAt = new Date().toISOString();
          send(200, {
            ok: true,
            submittedAt,
            category: serviceCategory,
            sanitized: {
              fullName,
              email,
              serviceCategory,
              description,
              phone: String(data.phone || '').trim() || 'Not provided',
              organization: String(data.organization || '').trim() || 'Not provided',
              budget: String(data.budget || '').trim() || 'Not sure yet',
              timeline: String(data.timeline || '').trim() || 'Not specified',
              referenceUrl: String(data.referenceUrl || '').trim() || 'None',
            },
          });
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    sourcemap: false,
  },
});
