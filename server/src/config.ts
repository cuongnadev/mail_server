import os from 'os';

export function getLocalIPs(): string[] {
    const nets = os.networkInterfaces();
    const results: string[] = [];

    for (const name of Object.keys(nets)) {
        for (const net of nets[name] || []) {
            if (net.family === 'IPv4' && !net.internal) {
                results.push(net.address);
            }
        }
    }

    return results;
}

export function getPrimaryIP(): string {
    const ips = getLocalIPs();
    // Ưu tiên IP đầu tiên (thường là mạng chính)
    return ips.length > 0 ? ips[0] : '127.0.0.1';
}

export const PORT = Number(process.env.PORT || 4000);