import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import { BlockList, isIP } from 'node:net';
import { load } from 'cheerio';
import { createCanvas, loadImage } from 'canvas';
import { prepareWAMessageMedia, extractUrlFromText, normalizeMessageContent } from 'whaileys';

const INSTALLED = Symbol('gameverse.linkPreviews');
const nativeFields = ['previewType','inviteLinkGroupType','inviteLinkGroupTypeV2','inviteLinkParentGroupSubjectV2','inviteLinkParentGroupThumbnailV2'];
const clean = (value, max=300) => String(value || '').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,max);

export function firstPreviewUrl(text) {
    if (typeof text !== 'string') return null;
    const explicit = text.match(/https?:\/\/[^\s<>"\u200b]+/i)?.[0];
    let match = explicit || extractUrlFromText(text);
    if (!match) return null;
    // The SDK also recognizes Nv.60, config.json and photo.jpg as URLs. Avoid
    // introducing network delays into ordinary bot text and diagnostics.
    if (!explicit && /\.(?:\d+|json|js|mjs|cjs|ts|md|txt|log|db|sqlite|png|jpe?g|webp|gif|mp[34]|webm|wav|html|css)(?:$|[/?#])/i.test(match)) return null;
    match = match.replace(/[.,;!?]+$/g,'');
    while (match.endsWith(')') && (match.match(/\)/g)||[]).length > (match.match(/\(/g)||[]).length) match=match.slice(0,-1);
    try { const url=new URL(/^https?:\/\//i.test(match)?match:'https://'+match); return /^https?:$/.test(url.protocol)&&!url.username&&!url.password?url.href:null; } catch { return null; }
}
export function inviteCode(url) {
    try { const parsed=new URL(url); return parsed.hostname==='chat.whatsapp.com' ? /^\/([A-Za-z0-9_-]{10,64})\/?$/.exec(parsed.pathname)?.[1] || null : null; } catch { return null; }
}
function sameUrl(a,b) { try { return firstPreviewUrl(a)===firstPreviewUrl(b); } catch { return false; } }
function binary(value,max=256*1024) {
    if (!Buffer.isBuffer(value)&&!(value instanceof Uint8Array)) return undefined;
    return value.length>0&&value.length<=max?Buffer.from(value):undefined;
}

/** Retain a genuine received preview only while its URL still matches the outgoing text. */
export function preserveLinkPreview(payload, source) {
    if (!payload || typeof payload.text!=='string' || payload.linkPreview!==undefined) return payload;
    const original=normalizeMessageContent(source)?.extendedTextMessage;
    if (!original?.title || !original.matchedText || !sameUrl(payload.text,original.matchedText)) return payload;
    const preview={ 'canonical-url':firstPreviewUrl(original.matchedText), 'matched-text':original.matchedText, title:clean(original.title), description:clean(original.description,500), jpegThumbnail:binary(original.jpegThumbnail) };
    if (original.thumbnailDirectPath&&original.mediaKey) preview.highQualityThumbnail={directPath:original.thumbnailDirectPath,mediaKey:binary(original.mediaKey,64),mediaKeyTimestamp:original.mediaKeyTimestamp,width:original.thumbnailWidth,height:original.thumbnailHeight,fileSha256:binary(original.thumbnailSha256,64),fileEncSha256:binary(original.thumbnailEncSha256,64)};
    const fields={}; for(const key of nativeFields) if(original[key]!=null) fields[key]=key.includes('Thumbnail')?binary(original[key]):original[key];
    preview.gameverseNativeFields=fields;
    return {...payload,linkPreview:preview};
}

const blocked=new BlockList();
for(const [base,prefix] of [['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],['203.0.113.0',24],['224.0.0.0',4],['240.0.0.0',4]]) blocked.addSubnet(base,prefix,'ipv4');
const globalIPv6=new BlockList();globalIPv6.addSubnet('2000::',3,'ipv6');
const blockedIPv6=new BlockList();for(const [base,prefix]of [['2001:db8::',32],['2001::',32],['2002::',16]])blockedIPv6.addSubnet(base,prefix,'ipv6');
export function publicAddress(address) { const version=isIP(address);return version===4?!blocked.check(address,'ipv4'):version===6&&globalIPv6.check(address,'ipv6')&&!blockedIPv6.check(address,'ipv6'); }
export function publicLookup(hostname, options, callback) {
    dns.lookup(hostname,{all:true,verbatim:true},(error,addresses)=>{
        if(error)return callback(error);
        if(!addresses.length||addresses.some(entry=>!publicAddress(entry.address)))return callback(new Error('Destino de prévia não público.'));
        if(options?.all)return callback(null,addresses);
        callback(null,addresses[0].address,addresses[0].family);
    });
}

/** Bounded public HTTP, including each redirect; no local files, credentials or private addresses. */
export async function fetchPreviewResource(rawUrl,{maxBytes=512*1024,timeoutMs=2500,redirects=3}={}) {
    const url=new URL(rawUrl);
    if(!/^https?:$/.test(url.protocol)||url.username||url.password||!['','80','443'].includes(url.port))throw new Error('URL de prévia não permitida.');
    const host=url.hostname.replace(/^\[|\]$/g,'');if(isIP(host)&&!publicAddress(host))throw new Error('Destino de prévia não público.');
    if(host==='localhost'||host.endsWith('.localhost')||host.endsWith('.local'))throw new Error('Destino de prévia não público.');
    return new Promise((resolve,reject)=>{
        const transport=url.protocol==='https:'?https:http;
        const request=transport.get(url,{lookup:publicLookup,headers:{'User-Agent':'Gameverse-LinkPreview/1.0','Accept':'text/html,image/jpeg,image/png;q=0.9,*/*;q=0.1','Accept-Encoding':'identity'}},response=>{
            if(response.statusCode>=300&&response.statusCode<400&&response.headers.location){response.resume();if(redirects<=0)return reject(new Error('Limite de redirecionamentos da prévia.'));fetchPreviewResource(new URL(response.headers.location,url).href,{maxBytes,timeoutMs,redirects:redirects-1}).then(resolve,reject);return;}
            if(response.statusCode!==200){response.resume();return reject(new Error('Prévia indisponível.'));}
            if(Number(response.headers['content-length'])>maxBytes){response.destroy();return reject(new Error('Recurso de prévia excede o limite.'));}
            let size=0;const chunks=[];response.on('data',chunk=>{size+=chunk.length;if(size>maxBytes){request.destroy(new Error('Recurso de prévia excede o limite.'));return;}chunks.push(chunk);});
            response.on('end',()=>resolve({buffer:Buffer.concat(chunks),url:url.href,contentType:String(response.headers['content-type']||'')}));response.on('error',reject);response.on('aborted',()=>reject(new Error('Recurso de prévia interrompido.')));
        });
        const deadline=setTimeout(()=>request.destroy(new Error('Tempo limite da prévia.')),timeoutMs);deadline.unref?.();request.on('close',()=>clearTimeout(deadline));request.on('error',reject);
    });
}

function imageDimensions(buffer) {
    if(buffer.length>=24&&buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return {width:buffer.readUInt32BE(16),height:buffer.readUInt32BE(20)};
    if(buffer[0]!==255||buffer[1]!==216)return null;
    let offset=2;
    while(offset+8<buffer.length){if(buffer[offset++]!==255)continue;while(buffer[offset]===255)offset++;const marker=buffer[offset++];if(marker===217||marker===218)break;if(marker===216||marker===1||(marker>=208&&marker<=215))continue;if(offset+2>buffer.length)break;const size=buffer.readUInt16BE(offset);if(size<2||offset+size>buffer.length)break;if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)&&size>=7)return{width:buffer.readUInt16BE(offset+5),height:buffer.readUInt16BE(offset+3)};offset+=size;}return null;
}
export async function previewImage(buffer) {
    const dimensions=imageDimensions(buffer);
    if(!dimensions||!dimensions.width||!dimensions.height||dimensions.width*dimensions.height>12000000||dimensions.width>6000||dimensions.height>6000)throw new Error('Dimensões da imagem de prévia inválidas.');
    const img=await loadImage(buffer),canvas=createCanvas(600,600),ctx=canvas.getContext('2d');
    ctx.fillStyle='#ffffff';ctx.fillRect(0,0,600,600);const scale=Math.max(600/img.width,600/img.height);ctx.drawImage(img,(600-img.width*scale)/2,(600-img.height*scale)/2,img.width*scale,img.height*scale);
    const small=createCanvas(240,240);small.getContext('2d').drawImage(canvas,0,0,240,240);
    return {full:canvas.toBuffer('image/jpeg',{quality:.88}),jpegThumbnail:small.toBuffer('image/jpeg',{quality:.8})};
}
export function htmlPreview(resource,url) {
    if(!/text\/html|application\/xhtml/i.test(resource.contentType))return null;
    const $=load(resource.buffer.toString('utf8'));
    const meta=key=>$(`meta[property="${key}"],meta[name="${key}"]`).first().attr('content');
    const title=clean(meta('og:title')||meta('twitter:title')||$('title').first().text());if(!title)return null;
    let image=meta('og:image')||meta('twitter:image');try{image=image?new URL(image,resource.url||url).href:undefined;}catch{image=undefined;}
    return {'canonical-url':resource.url||url,'matched-text':url,title,description:clean(meta('og:description')||meta('description')||meta('twitter:description'),500),originalThumbnailUrl:image};
}
function timeLimit(promise,ms) { let timer;const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Tempo limite da prévia.')),ms);timer.unref?.();});return Promise.race([promise,timeout]).finally(()=>clearTimeout(timer)); }

/** Per-socket cache avoids repeating metadata, photo download and upload in broadcasts. */
export function createPreviewResolver(sock,{fetchResource=fetchPreviewResource,prepareMedia=prepareWAMessageMedia,makeImage=previewImage,now=Date.now,timeoutMs=6500,maxEntries=100}={}) {
    const cache=new Map(),inflight=new Map();
    async function addImage(preview,imageUrl){
        if(!imageUrl)return preview;
        try{
            const resource=await fetchResource(imageUrl,{maxBytes:2*1024*1024});
            const image=await makeImage(resource.buffer);preview.jpegThumbnail=image.jpegThumbnail;
            if(sock.waUploadToServer){try{const uploaded=await prepareMedia({image:image.full},{upload:sock.waUploadToServer.bind(sock),mediaTypeOverride:'thumbnail-link'});if(uploaded?.imageMessage)preview.highQualityThumbnail={...uploaded.imageMessage,width:600,height:600};}catch{/* Inline JPEG remains valid when thumbnail upload is unavailable. */}}
        }catch{/* A private/unavailable photo cannot block the text or group name. */}
        return preview;
    }
    async function build(url){
        const code=inviteCode(url);
        if(code&&sock.groupGetInviteInfo){
            try{
                const group=await sock.groupGetInviteInfo(code);
                if(group?.subject&&group?.id?.endsWith('@g.us')){
                    let parent;
                    if(group.linkedParent&&sock.groupMetadata){try{parent=await sock.groupMetadata(group.linkedParent);}catch{}}
                    const type=group.isCommunity?1:group.isCommunityAnnounce?3:group.linkedParent?2:0;
                    const preview={'canonical-url':url,'matched-text':url,title:clean(group.subject),description:parent?.subject?`Grupo na comunidade “${clean(parent.subject)}”`:clean(group.desc,500),gameverseNativeFields:{previewType:0,inviteLinkGroupType:type,inviteLinkGroupTypeV2:type,...(parent?.subject?{inviteLinkParentGroupSubjectV2:clean(parent.subject)}:{})}};
                    let picture;try{picture=await sock.profilePictureUrl?.(group.id,'image');}catch{}
                    return addImage(preview,picture);
                }
            }catch{/* An invite lookup can be unavailable; public OG metadata is a fallback. */}
        }
        const resource=await fetchResource(url),preview=htmlPreview(resource,url);if(!preview)return null;
        if(code)preview.gameverseNativeFields={previewType:0,inviteLinkGroupType:0,inviteLinkGroupTypeV2:0};
        return addImage(preview,preview.originalThumbnailUrl);
    }
    return async text=>{
        const url=firstPreviewUrl(text);if(!url)return null;
        const code=inviteCode(url),key=code?'invite:'+code:url,cached=cache.get(key);
        let preview;
        if(cached&&cached.expires>now())preview=cached.value;
        else{
            if(!inflight.has(key)){
                const task=timeLimit(build(url),timeoutMs).catch(()=>null).then(value=>{cache.delete(key);cache.set(key,{value,expires:now()+(value?5*60000:30000)});while(cache.size>maxEntries)cache.delete(cache.keys().next().value);return value;}).finally(()=>inflight.delete(key));
                inflight.set(key,task);
            }
            preview=await inflight.get(key);
        }
        return preview?{...preview,'canonical-url':url,'matched-text':url}:null;
    };
}

function extendedText(text,preview,mentions) {
    const result={text,matchedText:preview['matched-text'],title:clean(preview.title),description:clean(preview.description,500),previewType:0};
    if(preview.jpegThumbnail)result.jpegThumbnail=binary(preview.jpegThumbnail);
    const image=preview.highQualityThumbnail;if(image){Object.assign(result,{thumbnailDirectPath:image.directPath,mediaKey:image.mediaKey,mediaKeyTimestamp:image.mediaKeyTimestamp,thumbnailWidth:image.width,thumbnailHeight:image.height,thumbnailSha256:image.fileSha256,thumbnailEncSha256:image.fileEncSha256});}
    for(const key of nativeFields)if(preview.gameverseNativeFields?.[key]!=null)result[key]=preview.gameverseNativeFields[key];
    if(mentions?.length)result.contextInfo={mentionedJid:[...mentions]};
    return result;
}
export function installLinkPreviewSupport(sock,options={}) {
    if(sock[INSTALLED])return sock;
    const send=sock.sendMessage.bind(sock),resolve=options.resolve||createPreviewResolver(sock,options);
    sock.sendMessage=async(jid,content,sendOptions)=>{
        const simple=content&&typeof content.text==='string'&&!['buttons','templateButtons','sections','interactiveMessage','edit','viewOnce'].some(key=>key in content);
        if(!simple||content.linkPreview===null)return send(jid,content,sendOptions);
        const url=firstPreviewUrl(content.text);if(!url)return send(jid,content,sendOptions);
        let preview=content.linkPreview;
        try{preview=preview===undefined?await resolve(content.text):preview;}catch{preview=null;}
        if(!preview)return send(jid,{...content,linkPreview:null},sendOptions);
        // SDK's text builder omits native invite fields. Its supported forward-content
        // path preserves protobuf fields and the normal send/quote/receipt lifecycle.
        // fromMe=true prevents the synthetic carrier from adding a forwarded label.
        const native=preview.gameverseNativeFields&&sameUrl(content.text,preview['matched-text']);
        if(native){
            const {text,linkPreview,...rest}=content;
            return send(jid,{...rest,forward:{key:{remoteJid:jid,fromMe:true},message:{extendedTextMessage:extendedText(text,preview,content.mentions)}}},sendOptions);
        }
        return send(jid,{...content,linkPreview:preview},sendOptions);
    };
    Object.defineProperty(sock,INSTALLED,{value:true});return sock;
}
