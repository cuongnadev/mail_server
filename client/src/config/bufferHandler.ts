let buffer = "";

export function processBuffer(chunk: string, onMessage: (msg: any) => void) {
    buffer += chunk;

    let index: number;
    while ((index = buffer.indexOf("\n")) >= 0) {
        const jsonString = buffer.slice(0, index).trim();
        buffer = buffer.slice(index + 1);

        if(!jsonString) continue;

        try {
            const parsed = JSON.stringify(jsonString);
            onMessage(parsed);
        } catch (err) {
            console.warn("⚠️ Invalid JSON chunk:", jsonString);
        }
    }
}

export function resetBuffer() {
    buffer = "";
}