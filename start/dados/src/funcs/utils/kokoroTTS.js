import { Worker } from 'worker_threads';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let worker = null;
let taskQueue = [];
let isBusy = false;

function initWorker() {
    if (!worker) {
        console.log("[Kokoro TTS] Inicializando o Worker Thread secundário...");
        worker = new Worker(path.join(__dirname, 'kokoroWorker.js'));
        
        worker.on('message', (msg) => {
            const currentTask = taskQueue.shift();
            isBusy = false;
            if (currentTask) {
                if (msg.success) {
                    currentTask.resolve(Buffer.from(msg.buffer));
                } else {
                    currentTask.reject(new Error(msg.error));
                }
            }
            processNext();
        });
        
        worker.on('error', (err) => {
            console.error('[Kokoro TTS Worker] Fatal Error:', err);
            isBusy = false;
            worker = null;
        });
    }
}

function processNext() {
    if (isBusy || taskQueue.length === 0) return;
    isBusy = true;
    const task = taskQueue[0]; // peek
    worker.postMessage({ type: 'generate', data: { text: task.text, voiceId: task.voiceId } });
}

export async function generateAstraVoice(text, voiceId = "pf_dora") {
    if (!text || typeof text !== 'string') return null;
    initWorker();
    
    return new Promise((resolve, reject) => {
        taskQueue.push({ text, voiceId, resolve, reject });
        processNext();
    }).catch(error => {
        console.error('[Kokoro TTS] Erro ao gerar voz:', error.message);
        return null;
    });
}
