/**
 * YouTube Download - Usando API SaveTube
 * Implementação usando a API SaveTube para download de áudio e vídeo
 * 
 * SEM SISTEMA DE CACHE - cada requisição baixa um novo arquivo
 */

import axios from 'axios';
import yts from 'yt-search';
import crypto from 'crypto';

// ============================================
// CONFIGURAÇÕES
// ============================================

const CONFIG = {
  TIMEOUT: 60000,
  DOWNLOAD_TIMEOUT: 180000,
  USER_AGENT: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
};

// ============================================
// CLASSE SAVETUBE
// ============================================

class SaveTube {
  constructor() {
    this.api = {
      base: "https://media.savetube.vip/api",
      cdn: "/random-cdn",
      info: "/v2/info",
      download: "/download"
    };

    this.headers = {
      accept: "*/*",
      "content-type": "application/json",
      origin: "https://media.savetube.vip",
      referer: "https://media.savetube.vip/",
      "user-agent": CONFIG.USER_AGENT
    };

    this.formats = ["144", "240", "360", "480", "720", "1080", "mp3"];
    this.secretKey = 'C5D58EF67A7584E4A29F6C35BBC4EB12';
  }

  hexToBuffer(hexString) {
    const matches = hexString.match(/.{1,2}/g);
    return new Uint8Array(matches.map(b => parseInt(b, 16)));
  }

  async decrypt(enc) {
    try {
      if (!enc || typeof enc !== 'string') {
        throw new Error("Dados criptografados ausentes ou invlidos");
      }

      // Converte Base64 para Buffer (mais estvel no Node.js que atob)
      const data = Buffer.from(enc, 'base64');
      
      if (data.length < 16) {
        throw new Error(`Dados muito curtos para descriptografia (${data.length} bytes).`);
      }

      const iv = data.slice(0, 16);
      const content = data.slice(16);
      const key = this.hexToBuffer(this.secretKey);

      const cryptoKey = await crypto.subtle.importKey(
        'raw',
        key,
        { name: 'AES-CBC' },
        false,
        ['decrypt']
      );

      // Usar a estrutura correta para iv (Buffer -> Uint8Array)
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-CBC', iv: new Uint8Array(iv) },
        cryptoKey,
        new Uint8Array(content)
      );

      const decryptedText = new TextDecoder().decode(decrypted);
      return JSON.parse(decryptedText);
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }


  isUrl(str) {
    try {
      new URL(str);
      return true;
    } catch (_) {
      return false;
    }
  }

  youtube(url) {
    if (!url) return null;
    const patterns = [
      /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/
    ];
    for (let pattern of patterns) {
      if (pattern.test(url)) return url.match(pattern)[1];
    }
    return null;
  }

  async request(endpoint, data = {}, method = 'POST') {
    try {
      const url = endpoint.startsWith('http') ? endpoint : `${this.api.base}${endpoint}`;
      const options = {
        method,
        headers: this.headers
      };

      if (method === 'POST') {
        options.body = JSON.stringify(data);
      }

      const response = await fetch(url, options);
      const responseData = await response.json();

      return {
        status: response.ok,
        code: response.status,
        data: responseData
      };
    } catch (error) {
      return {
        status: false,
        code: 500,
        error: error.message
      };
    }
  }

  async getCDN() {
    const response = await this.request(this.api.cdn, {}, 'GET');
    if (!response.status) return response;
    return {
      status: true,
      code: 200,
      data: response.data.cdn
    };
  }

  async download(link, format) {
    if (!link) {
      return {
        status: false,
        code: 400,
        error: "URL is required"
      };
    }

    if (!this.isUrl(link)) {
      return {
        status: false,
        code: 400,
        error: "Invalid YouTube URL"
      };
    }

    if (!format || !this.formats.includes(format)) {
      return {
        status: false,
        code: 400,
        error: "Format is unavailable",
        available_fmt: this.formats
      };
    }

    const id = this.youtube(link);
    if (!id) {
      return {
        status: false,
        code: 400,
        error: "Cannot extract YouTube video ID"
      };
    }

    let lastError = "Falha ao processar download no SaveTube";

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const cdnx = await this.getCDN();
        if (!cdnx.status) {
          lastError = cdnx.error || "Falha ao obter CDN";
          continue;
        }
        const cdn = cdnx.data;

        const result = await this.request(`https://${cdn}${this.api.info}`, {
          url: `https://www.youtube.com/watch?v=${id}`
        });
        if (!result.status || !result.data?.data) {
          lastError = result.error || "Falha ao obter dados do vídeo";
          continue;
        }

        const decrypted = await this.decrypt(result.data.data);

        const dl = await this.request(`https://${cdn}${this.api.download}`, {
          id: id,
          downloadType: format === 'mp3' ? 'audio' : 'video',
          quality: format === 'mp3' ? '128' : format,
          key: decrypted.key
        });

        if (!dl.status || !dl.data?.data?.downloadUrl) {
          lastError = dl.error || "URL de download indisponível";
          continue;
        }

        return {
          status: true,
          code: 200,
          result: {
            title: decrypted.title || "Unknown",
            type: format === 'mp3' ? 'audio' : 'video',
            format: format,
            thumbnail: decrypted.thumbnail || `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
            download: dl.data.data.downloadUrl,
            id: id,
            key: decrypted.key,
            duration: decrypted.duration,
            quality: format === 'mp3' ? '128' : format,
            downloaded: dl.data.data.downloaded || false
          }
        };

      } catch (error) {
        lastError = error.message;
      }
    }

    return {
      status: false,
      code: 500,
      error: lastError
    };
  }
}

// ============================================
// INSTÂNCIA DO SAVETUBE
// ============================================

const savetube = new SaveTube();

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

/**
 * Extrai o ID do vídeo do YouTube de uma URL
 * @param {string} url - URL do vídeo do YouTube
 * @returns {string|null} ID do vídeo ou null se não encontrado
 */
function getYouTubeVideoId(url) {
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|v\/|embed\/|user\/[^\/\n\s]+\/)?(?:watch\?v=|v%3D|embed%2F|video%2F)?|youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/|youtube\.com\/playlist\?list=)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

/**
 * Formata segundos em string de duração (HH:MM:SS ou MM:SS)
 * @param {number} seconds - Segundos totais
 * @returns {string} Duração formatada
 */
function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return "00:00";
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Converte duração para segundos (aceita string ou número)
 * @param {string|number} duration - Duração em segundos (número) ou formato HH:MM:SS (string)
 * @returns {number} Segundos totais
 */
function parseDuration(duration) {
  if (!duration) return 0;
  
  // Se já for número, retorna direto
  if (typeof duration === 'number') {
    return Math.floor(duration);
  }
  
  // Se for string, tenta fazer o parse
  if (typeof duration === 'string') {
    try {
      const parts = duration.split(':').map(Number);
      if (parts.length === 3) {
        return parts[0] * 3600 + parts[1] * 60 + parts[2];
      } else if (parts.length === 2) {
        return parts[0] * 60 + parts[1];
      }
    } catch (e) {
      console.error('Erro ao fazer parse da duração:', e.message);
    }
  }
  
  return 0;
}

/**
 * Baixa o arquivo da URL e retorna o buffer
 * @param {string} url - URL do arquivo
 * @param {function} onProgress - Callback opcional para progresso (recebe {percent, total, loaded})
 * @returns {Promise<Buffer>} Buffer do arquivo
 */
async function downloadFile(url, onProgress = null) {
  try {
    console.log(`📥 Baixando arquivo...`);
    const response = await axios.get(url, {
      responseType: 'arraybuffer',
      timeout: CONFIG.DOWNLOAD_TIMEOUT,
      headers: {
        'User-Agent': CONFIG.USER_AGENT,
        'Accept': '*/*',
        'Referer': 'https://media.savetube.vip/'
      },
      onDownloadProgress: (progressEvent) => {
        if (onProgress) {
          const loaded = progressEvent.loaded || 0;
          const total = progressEvent.total || (loaded > 0 ? Math.max(loaded, 4 * 1024 * 1024) : 4 * 1024 * 1024);
          const percent = Math.min(99, Math.round((loaded * 100) / total));
          onProgress({ percent, total, loaded });
        }
      }
    });
    
    const buffer = Buffer.from(response.data);
    
    // Verificao bsica de erro no buffer (se for muito pequeno ou for um JSON de erro)
    if (buffer.length < 1000) {
      const text = buffer.toString().trim();
      if (text.startsWith('{') || text.includes('error')) {
        console.error('❌ Buffer parece ser um erro JSON:', text);
        return null;
      }
    }
    
    return buffer;
  } catch (error) {
    console.error('Erro ao baixar arquivo:', error.message);
    return null;
  }
}

// ============================================
// FUNÇÕES DE DOWNLOAD (SaveTube)
// ============================================

/**
 * Download de áudio usando a API SaveTube
 * @param {string} url - URL do vídeo do YouTube
 * @param {function} onProgress - Callback opcional para progresso
 * @returns {Promise<Object>} Resultado do download
 */
async function DownloadSaveTubeAudio(url, onProgress = null) {
  try {
    console.log(`🚀 [SaveTube] Baixando mp3...`);
    
    const saveTubeResult = await savetube.download(url, "mp3");

    if (!saveTubeResult.status) {
      throw new Error(saveTubeResult.error || "Falha ao obter áudio");
    }

    const result = saveTubeResult.result;
    
    // Buscar informações adicionais
    let videoInfo = null;
    try {
      const searchResults = await yts(url);
      videoInfo = searchResults?.videos?.[0] || null;
    } catch (e) {}

    // Baixar o arquivo
    const buffer = await downloadFile(result.download, onProgress);
    if (!buffer || buffer.length === 0) {
      throw new Error("O arquivo baixado est vazio ou invlido.");
    }

    const durationSeconds = result.duration ? parseDuration(result.duration) : (videoInfo?.seconds || 0);

    return {
      success: true,
      buffer,
      title: result.title || 'YouTube Audio',
      thumbnail: result.thumbnail || videoInfo?.thumbnail || '',
      quality: '128 kbps',
      filename: `${result.title?.replace(/[^\w\s]/gi, '') || 'audio'}.mp3`,
      tempo: durationSeconds,
      source: 'savetube'
    };
    
  } catch (error) {
    console.error(`❌ [SaveTube] Erro no áudio:`, error.message);
    return { success: false, error: error.message, source: 'savetube' };
  }
}

/**
 * Download de vídeo usando a API SaveTube
 * @param {string} url - URL do vídeo do YouTube
 * @param {string} qualidade - Qualidade desejada (144, 240, 360, 480, 720, 1080)
 * @param {function} onProgress - Callback opcional para progresso
 * @returns {Promise<Object>} Resultado do download
 */
async function DownloadSaveTubeVideo(url, qualidade = '360', onProgress = null) {
  try {
    const quality = String(qualidade).replace('p', '');
    console.log(`🚀 [SaveTube] Baixando vídeo em ${quality}p...`);
    
    const validResolutions = savetube.formats.filter(f => f !== "mp3");
    if (!validResolutions.includes(quality)) {
      throw new Error(`Resolução inválida. Disponíveis: ${validResolutions.join(", ")}`);
    }

    const saveTubeResult = await savetube.download(url, quality);
    if (!saveTubeResult.status) {
      throw new Error(saveTubeResult.error || "Falha ao obter vídeo");
    }

    const result = saveTubeResult.result;
    
    let videoInfo = null;
    try {
      const searchResults = await yts(url);
      videoInfo = searchResults?.videos?.[0] || null;
    } catch (e) {}

    // Baixar o arquivo
    const buffer = await downloadFile(result.download, onProgress);
    if (!buffer || buffer.length === 0) {
      throw new Error("O arquivo baixado est vazio ou invlido.");
    }

    console.log(`✅ [SaveTube] Download concludo: ${result.title} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);

    const durationSeconds = result.duration ? parseDuration(result.duration) : (videoInfo?.seconds || 0);


    return {
      success: true,
      buffer,
      title: result.title || 'YouTube Video',
      thumbnail: result.thumbnail || videoInfo?.thumbnail || '',
      quality: `${result.quality || quality}p`,
      filename: `${result.title?.replace(/[^\w\s]/gi, '') || 'video'} (${quality}p).mp4`,
      tempo: durationSeconds,
      source: 'savetube'
    };
    
  } catch (error) {
    console.error(`❌ [SaveTube] Erro no vídeo:`, error.message);
    return { success: false, error: error.message, source: 'savetube' };
  }
}



// ============================================
// FUNÇÕES PÚBLICAS (API)
// ============================================

/**
 * Pesquisa vídeos no YouTube
 * @param {string} query - Termo de pesquisa
 * @returns {Promise<Object>} Resultado da pesquisa
 */
async function search(query) {
  try {
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return { ok: false, msg: 'Termo de pesquisa inválido' };
    }

    const results = await yts(query);
    const video = results?.videos?.[0];

    if (!video) {
      return { ok: false, msg: 'Nenhum vídeo encontrado' };
    }

    const seconds = Number.isFinite(video.seconds) ? video.seconds : 0;
    const timestamp = video.timestamp || formatDuration(seconds);

    const result = {
      criador: 'Kim',
      data: {
        videoId: video.videoId || video.id || '',
        url: video.url,
        title: video.title,
        description: video.description || '',
        image: video.image || video.thumbnail || '',
        thumbnail: video.thumbnail || video.image || '',
        seconds,
        timestamp,
        duration: { seconds, timestamp },
        ago: video.ago || video.uploadedAt || '',
        views: video.views || 0,
        author: {
          name: video.author?.name || 'Unknown',
          url: video.author?.url || ''
        }
      }
    };

    return { ok: true, ...result };
  } catch (error) {
    console.error('Erro na busca YouTube:', error.message);
    return { ok: false, msg: 'Erro ao buscar vídeo: ' + error.message };
  }
}

/**
 * Pesquisa múltiplos vídeos no YouTube
 * @param {string} query - Termo de pesquisa
 * @param {number} count - Número de resultados a retornar (padrão: 3)
 * @returns {Promise<Object>} { ok: boolean, results: Array, msg?: string }
 */
async function searchMany(query, count = 3) {
  try {
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return { ok: false, results: [], msg: 'Termo de pesquisa inválido' };
    }

    const results = await yts(query);
    const videos = results?.videos?.slice(0, count) || [];

    if (videos.length === 0) {
      return { ok: false, results: [], msg: 'Nenhum vídeo encontrado' };
    }

    const mapped = videos.map(video => {
      const seconds = Number.isFinite(video.seconds) ? video.seconds : 0;
      const timestamp = video.timestamp || formatDuration(seconds);
      return {
        videoId: video.videoId || video.id || '',
        url: video.url,
        title: video.title,
        description: video.description || '',
        image: video.image || video.thumbnail || '',
        thumbnail: video.thumbnail || video.image || '',
        seconds,
        timestamp,
        ago: video.ago || video.uploadedAt || '',
        views: video.views || 0,
        author: {
          name: video.author?.name || 'Unknown',
          url: video.author?.url || ''
        }
      };
    });

    return { ok: true, results: mapped };
  } catch (error) {
    console.error('Erro na busca múltipla YouTube:', error.message);
    return { ok: false, results: [], msg: 'Erro ao buscar vídeos: ' + error.message };
  }
}

/**
 * Download de áudio (MP3) usando SaveTube
 * @param {string} url - URL do vídeo do YouTube
 * @param {number|function} arg2 - Bitrate (padrão: 128) ou callback de progresso
 * @param {function} arg3 - Callback de progresso (se arg2 for número)
 * @returns {Promise<Object>} Resultado do download
 */
async function mp3(url, arg2, arg3) {
  try {
    const id = getYouTubeVideoId(url);
    if (!id) {
      return { ok: false, msg: 'URL inválida do YouTube' };
    }

    let quality = 128;
    let onProgress = null;

    if (typeof arg2 === 'function') {
      onProgress = arg2;
    } else {
      quality = arg2 || 128;
      onProgress = arg3;
    }

    const videoUrl = `https://youtube.com/watch?v=${id}`;
    
    const result = await DownloadSaveTubeAudio(videoUrl, onProgress);
    
    if (!result.success || !result.buffer) {
      return {
        ok: false,
        msg: result.error || 'Erro ao processar áudio'
      };
    }

    const downloadResult = {
      criador: 'Kim',
      buffer: result.buffer,
      title: result.title,
      thumbnail: result.thumbnail,
      quality: result.quality || 'mp3',
      filename: result.filename || `${result.title || 'audio'}.mp3`,
      source: result.source,
      tempo: result.tempo || 0
    };

    return { ok: true, ...downloadResult };
  } catch (error) {
    console.error('Erro no download MP3:', error.message);
    return { ok: false, msg: 'Erro ao baixar áudio: ' + error.message };
  }
}

/**
 * Download de vídeo (MP4) usando SaveTube
 * @param {string} url - URL do vídeo do YouTube
 * @param {string|function} arg2 - Qualidade (padrão: 360p) ou callback de progresso
 * @param {function} arg3 - Callback de progresso (se arg2 for string)
 * @returns {Promise<Object>} Resultado do download
 */
async function mp4(url, arg2, arg3) {
  try {
    const id = getYouTubeVideoId(url);
    if (!id) {
      return { ok: false, msg: 'URL inválida do YouTube' };
    }

    let quality = '360p';
    let onProgress = null;

    if (typeof arg2 === 'function') {
      onProgress = arg2;
    } else {
      quality = arg2 || '360p';
      onProgress = arg3;
    }

    const videoUrl = `https://youtube.com/watch?v=${id}`;
    
    const result = await DownloadSaveTubeVideo(videoUrl, quality, onProgress);
    
    if (!result.success || !result.buffer) {
      return {
        ok: false,
        msg: result.error || 'Erro ao processar vídeo'
      };
    }

    const downloadResult = {
      criador: 'Kim',
      buffer: result.buffer,
      title: result.title,
      thumbnail: result.thumbnail,
      quality: result.quality || quality,
      filename: result.filename || `${result.title || 'video'} (${quality}).mp4`,
      source: result.source,
      tempo: result.tempo || 0
    };

    return { ok: true, ...downloadResult };
  } catch (error) {
    console.error('Erro no download MP4:', error.message);
    return { ok: false, msg: 'Erro ao baixar vídeo: ' + error.message };
  }
}

// ============================================
// ALIASES PARA COMPATIBILIDADE
// ============================================

export const ytmp3 = mp3;
export const ytmp4 = mp4;


// ============================================
// EXPORTS
// ============================================

export { 
  search,
  searchMany,
  mp3, 
  mp4,
  DownloadSaveTubeAudio,
  DownloadSaveTubeVideo,
  SaveTube,
  savetube
};
