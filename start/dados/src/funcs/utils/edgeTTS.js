import { EdgeTTS } from 'node-edge-tts';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';

// Confifuramos o ffmpeg-static para o motor local
ffmpeg.setFfmpegPath(ffmpegStatic);

/**
 * Generate audio from text using Microsoft Edge TTS (Azure Neural Voices)
 * @param {string} text The text to convert to speech
 * @param {string} voiceId Optional voice ID (Thalita is female, soft/sexy and Brazilian)
 * @returns {Promise<Buffer|null>} OGG Opus Audio buffer or null on error
 */
export async function generateAstraVoice(text, voiceId = "pt-BR-FranciscaNeural") {
    if (!text || typeof text !== 'string') return null;

    try {
        const id = crypto.randomBytes(8).toString('hex');
        const tmpdir = os.tmpdir();
        const mp3Path = path.join(tmpdir, `${id}.mp3`);
        const oggPath = path.join(tmpdir, `${id}.ogg`);
        
        // Inicializa o TTS da Microsoft (Ilimitado, gratuito e ideal para VPS)
        const tts = new EdgeTTS({
            voice: voiceId,
            lang: 'pt-BR',
            rate: '-10%',   
            pitch: '+10%', 
            timeout: 60000,
            outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
        });
        
        // Baixa o MP3 da Microsoft super rápido
        await tts.ttsPromise(text, mp3Path);
        
        // Converte na hora para OGG OPUS (Formato Nativo Gravador de Voz Whatsapp)
        return new Promise((resolve, reject) => {
            ffmpeg(mp3Path)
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
                        const result = fs.readFileSync(oggPath);
                        fs.unlinkSync(mp3Path);
                        fs.unlinkSync(oggPath);
                        resolve(result);
                    } catch (e) {
                        reject(e);
                    }
                })
                .on('error', (err) => {
                    try { fs.unlinkSync(mp3Path); } catch (e) {}
                    try { fs.unlinkSync(oggPath); } catch (e) {}
                    reject(err);
                })
                .save(oggPath);
        });
    } catch (error) {
        console.error('[Edge TTS] Erro ao gerar voz:', error.message || error);
        return null;
    }
}
