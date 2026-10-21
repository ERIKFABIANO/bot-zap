import { parentPort, workerData } from 'worker_threads';
import { KokoroTTS } from 'kokoro-js';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';

ffmpeg.setFfmpegPath(ffmpegStatic);

let _kokoroInstance = null;

async function getKokoroInstance() {
    if (!_kokoroInstance) {
        _kokoroInstance = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
            dtype: "q8",
        });
    }
    return _kokoroInstance;
}

function encodeWAV(samples, sampleRate) {
    let buffer = new ArrayBuffer(44 + samples.length * 2);
    let view = new DataView(buffer);
    let writeString = function (view, offset, string) {
        for (let i = 0; i < string.length; i++) {
            view.setUint8(offset + i, string.charCodeAt(i));
        }
    };
    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    writeString(view, 8, 'WAVE');
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, 'data');
    view.setUint32(40, samples.length * 2, true);
    let offset = 44;
    for (let i = 0; i < samples.length; i++, offset += 2) {
        let s = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    return Buffer.from(buffer);
}

function convertWavToOggOptus(wavBuffer) {
    return new Promise((resolve, reject) => {
        const id = crypto.randomBytes(8).toString('hex');
        const tmpdir = os.tmpdir();
        const inPath = path.join(tmpdir, `${id}.wav`);
        const outPath = path.join(tmpdir, `${id}.ogg`);
        
        try { fs.writeFileSync(inPath, wavBuffer); } catch(e) { return reject(e); }

        ffmpeg(inPath)
            .audioCodec('libopus')
            .audioBitrate('48k')
            .addOutputOptions([
                '-vbr on',
                '-compression_level 10',
                '-frame_duration 20',
                '-application voip'
            ])
            .toFormat('ogg')
            .on('end', () => {
                try {
                    const result = fs.readFileSync(outPath);
                    fs.unlinkSync(inPath);
                    fs.unlinkSync(outPath);
                    resolve(result);
                } catch (e) {
                    reject(e);
                }
            })
            .on('error', (err) => {
                try { fs.unlinkSync(inPath); } catch (e) {}
                try { fs.unlinkSync(outPath); } catch (e) {}
                reject(err);
            })
            .save(outPath);
    });
}

async function processTTS({ text, voiceId }) {
    try {
        const tts = await getKokoroInstance();
        const audio = await tts.generate(text, { voice: voiceId });
        const wavBuffer = encodeWAV(audio.audio, audio.sampling_rate);
        
        const oggBuffer = await convertWavToOggOptus(wavBuffer);
        parentPort.postMessage({ success: true, buffer: oggBuffer });
    } catch (e) {
        parentPort.postMessage({ success: false, error: e.message });
    }
}

parentPort.on('message', (msg) => {
    if (msg.type === 'generate') {
        processTTS(msg.data);
    }
});
