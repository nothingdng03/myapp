import crypto from 'crypto';

const PASS_PHRASE = '!$!^!nhungiday#!$&%vancon&#^#@%@';

/**
 * Triển khai GibberishAES.enc từ PHP
 * Tương thích với thư viện Gibberish-AES (đã ngừng hoạt động)
 */
export function encryptAES(text: string, pass: string): string {
    const salt = crypto.randomBytes(8);
    const data00 = Buffer.concat([Buffer.from(pass), salt]);

    let md5Hashes: Buffer[] = [];
    md5Hashes[0] = crypto.createHash('md5').update(data00).digest();
    let result = md5Hashes[0];

    // 3 vòng cho AES-256
    for (let i = 1; i < 3; i++) {
        md5Hashes[i] = crypto.createHash('md5').update(Buffer.concat([md5Hashes[i - 1], data00])).digest();
        result = Buffer.concat([result, md5Hashes[i]]);
    }

    const key = result.subarray(0, 32);
    const iv = result.subarray(32, 48);

    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
    let encrypted = cipher.update(text, 'utf8');
    encrypted = Buffer.concat([encrypted, cipher.final()]);

    const saltPrefix = Buffer.from('Salted__');
    const finalBuffer = Buffer.concat([saltPrefix, salt, encrypted]);

    return finalBuffer.toString('base64');
}

/**
 * Mã hóa link video giống như PHP encryptLink
 */
export function encryptLink(url: string): string {
    const encrypted = encryptAES(url, PASS_PHRASE);
    return encrypted.replace(/\+/g, '-');
}

/**
 * Chuyển đổi URL gốc thành URL nhúng thông qua API proxy
 */
export function transformEmbedUrl(url: string): string {
    if (!url) return '';

    const link = encryptLink(url);

    if (/#xvideos\.com\/video([^/]+)\/([^/]+)/.test(url) || /#xnxx\.com\/video([^/]+)\/([^/]+)/.test(url)) {
        return `https://api.javhdhay.us/xxplay/embed-xv.php?link=${link}`;
    } else if (url.includes('facebook.com/100070156925209/')) {
        return `https://api.javhdhay.us/fb-api/embed-jav-h.php?link=${link}`;
    } else if (url.includes('facebook.com/100023297407529/')) {
        return `https://api.javhdhay.us/fb-api/embed-jav-c1.php?link=${link}`;
    } else if (url.includes('facebook.com/100003461838669/')) {
        return `https://api.javhdhay.us/fb-api/embed-jav-c2.php?link=${link}`;
    } else if (url.includes('facebook.com/100011996746902/')) {
        return `https://api.javhdhay.us/fb-api/embed-jav-cx.php?link=${link}`;
    } else if (url.includes('facebook.com/100022225985099/')) {
        return `https://api.javhdhay.us/xxplay/embed-jav-tm.php?link=${link}`;
    } else if (url.includes('facebook.com/100010818451773/')) {
        return `https://api.javhdhay.us/fb-api/embed-jav-yn.php?link=${link}`;
    } else if (url.includes('facebook.com/')) {
        return ''; // Video bị xóa hoặc không xác định
    } else if (/#spankbang\.com\/(.*?)\//.test(url)) {
        return `https://api.javhdhay.us/xxplay/embed-spank.php?link=${link}`;
    } else if (/#blogspot\.com\/(.*?)\//.test(url)) {
        return `https://nghienphimsex.com/xxplay/embed-blog.php?link=${link}`;
    } else if (/#anh\.moe\/(.*?)/.test(url)) {
        return `https://api.javhdhay.us/xxplay/embed-anh.php?link=${link}`;
    } else if (url.includes('pornhub.com/')) {
        return `https://api.javhdhay.us/xxplay/sembed.php?link=${link}`;
    }

    // Mặc định
    return `https://api.javhdhay.us/xxplay/sembed.php?link=${link}`;
}
