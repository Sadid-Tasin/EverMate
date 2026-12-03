import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createClient } from '@supabase/supabase-js';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [
            react(),
            {
                name: 'local-health-api',
                configureServer(server) {
                    server.middlewares.use('/api/health', async (req, res) => {
                        if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
                            res.statusCode = 500;
                            return res.end(JSON.stringify({ error: 'Missing .env keys' }));
                        }
                        const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
                        res.setHeader('Content-Type', 'application/json');

                        if (req.method === 'GET') {
                            const { data, error } = await supabase
                                .from('health_checkups')
                                .select('*')
                                .order('created_at', { ascending: true });
                            res.statusCode = error ? 500 : 200;
                            return res.end(JSON.stringify(error ? { error: error.message } : data));
                        }

                        if (req.method === 'POST') {
                            let body = '';
                            req.on('data', (chunk) => (body += chunk));
                            req.on('end', async () => {
                                const payload = JSON.parse(body || '{}');
                                const { error } = await supabase.from('health_checkups').insert([payload]);
                                res.statusCode = error ? 500 : 201;
                                res.end(JSON.stringify(error ? { error: error.message } : { ok: true }));
                            });
                        }
                    });
                },
            },
        ],
    };
});