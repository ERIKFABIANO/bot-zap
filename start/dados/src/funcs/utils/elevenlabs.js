import axios from 'axios';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';

// API Key provided by the user originally
const ELEVENLABS_API_KEY = 'sk_f325305646318eda2227a69dc36577c325e7e3780d0640c3';
const ELEVENLABS_API_URL = 'https://api.elevenlabs.io/v1/text-to-speech';
// Jessica - Muito fofa, lúdica, brilhante e quente
const DEFAULT_VOICE_ID = 'cgSgspJ2msm6clMCkdW9'; 

ffmpeg.setFfmpegPath(ffmpegStatic);

function convertMp3ToOgg(inputBuffer) {
  return new Promise((resolve, reject) => {
    const tempId = crypto.randomBytes(8).toString('hex');
    const tmpdir = os.tmpdir();
    const inPath = path.join(tmpdir, `${tempId}.mp3`);
    const outPath = path.join(tmpdir, `${tempId}.ogg`);
    
    try {
      fs.writeFileSync(inPath, inputBuffer);
    } catch (e) {
      return reject(e);
    }
    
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

/**
 * Generate audio from text using ElevenLabs API
 */
export async function generateAstraVoice(text, voiceId = DEFAULT_VOICE_ID) {
  if (!text || typeof text !== 'string') return null;

  try {
    const response = await axios.post(
      `${ELEVENLABS_API_URL}/${voiceId}`,
      {
        text: text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.7, 
          similarity_boost: 0.8,
          style: 0.35, // Adiciona uma variação mais sussurrada e emocional
          use_speaker_boost: true
        }
      },
      {
        headers: {
          'Accept': 'audio/mpeg',
          'xi-api-key': ELEVENLABS_API_KEY,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );

    const mp3Buffer = Buffer.from(response.data);
    const oggBuffer = await convertMp3ToOgg(mp3Buffer);
    return oggBuffer;
  } catch (error) {
    if (error.response) {
      console.error('[ElevenLabs] Erro ao gerar voz:', error.response.status, error.response.data.toString());
    } else {
      console.error('[ElevenLabs] Erro ao gerar voz:', error.message);
    }
    return null;
  }
}
