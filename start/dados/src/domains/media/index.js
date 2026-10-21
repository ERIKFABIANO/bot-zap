// Fronteira de mídia, pesquisa e downloads.
export { getInfo as gdriveGetInfo } from '../../funcs/utils/gdrive.js';
export { getInfo as mediafireGetInfo } from '../../funcs/utils/mediafire.js';
export { getInfo as twitterGetInfo } from '../../funcs/utils/twitter.js';
export { search, searchNews } from '../../funcs/utils/search.js';
export { removeBg, upscale } from '../../funcs/utils/imagetools.js';
export { getAllMedia, downloadMedia } from '../../funcs/downloads/alldl.js';
export { default as spotifyModule } from '../../funcs/downloads/spotify.js';
