/**
 * Cloudflare Edge Worker - Dual-Repo Reverse Proxy & Security Gateway
 * Domain: www.blankon.tech
 * 
 * Routing Logic:
 *  - /internal and /internal/* -> Proxy ke Repo Internal (blankon-ims.pages.dev)
 *  - /* (root and other paths)  -> Proxy ke Repo Public User (blankon-public.pages.dev)
 * 
 * Security Guard:
 *  - Menjalankan verifikasi proteksi SEBELUM file aplikasi internal (HTML/JS) dimuat ke browser client.
 */

// Ganti URL origin ini sesuai nama project Cloudflare Pages Anda
const PUBLIC_PAGES_ORIGIN = "https://blankon-public.pages.dev";
const INTERNAL_PAGES_ORIGIN = "https://blankon-ims.pages.dev";

// Konfigurasi opsi proteksi internal
const AUTH_CONFIG = {
  // Mode autentikasi: 'cloudflare_access' (Zero Trust), 'cookie_session', atau 'hybrid'
  mode: 'hybrid',
  // Nama cookie untuk autentikasi custom session
  sessionCookieName: 'blankon_ims_session',
  // Path publik di dalam /internal yang tidak diblokir (misal halaman login dan asset statis)
  publicInternalPaths: [
    '/internal/login',
    '/internal/login/',
    '/internal/_next/', // Chunks / CSS / JS Next.js
    '/internal/favicon.ico',
  ],
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 1. ROUTING KE APLIKASI INTERNAL (/internal atau /internal/*)
    if (pathname === '/internal' || pathname.startsWith('/internal/')) {
      // Normalisasi: jika user mengakses persis '/internal', redirect ke '/internal/' agar Next.js basePath match
      if (pathname === '/internal') {
        url.pathname = '/internal/';
        return Response.redirect(url.toString(), 301);
      }

      // --- LAYER PROTEKSI SEBELUM APLIKASI DIMUAT (EDGE AUTH GUARD) ---
      const isPublicAssetOrLogin = AUTH_CONFIG.publicInternalPaths.some(p => pathname.startsWith(p));
      
      if (!isPublicAssetOrLogin) {
        // Cek 1: Apakah request melewati Cloudflare Zero Trust / Access?
        const cfAccessJwt = request.headers.get('Cf-Access-Jwt-Assertion');

        // Cek 2: Apakah ada cookie session valid?
        const cookieHeader = request.headers.get('Cookie') || '';
        const hasSessionCookie = cookieHeader.includes(`${AUTH_CONFIG.sessionCookieName}=`);

        // Jika tidak memiliki Cloudflare Access JWT maupun session cookie valid:
        if (!cfAccessJwt && !hasSessionCookie) {
          // Cegah download aplikasi internal: Redirect langsung ke halaman login
          const loginUrl = new URL('/internal/login/', url.origin);
          loginUrl.searchParams.set('redirect_to', pathname + url.search);
          return Response.redirect(loginUrl.toString(), 302);
        }
      }

      // Proxy request ke Cloudflare Pages Internal
      return proxyRequest(request, INTERNAL_PAGES_ORIGIN);
    }

    // 2. ROUTING KE APLIKASI PUBLIC / USER (Root / dan path lainnya)
    return proxyRequest(request, PUBLIC_PAGES_ORIGIN);
  },
};

/**
 * Proxy helper function: Meneruskan request ke target Cloudflare Pages origin
 * dengan mempertahankan header, query string, dan SSL context.
 */
async function proxyRequest(incomingRequest, targetOrigin) {
  const url = new URL(incomingRequest.url);
  const targetUrl = new URL(targetOrigin);

  // Buat URL tujuan dengan origin Cloudflare Pages dan path yang sama
  targetUrl.pathname = url.pathname;
  targetUrl.search = url.search;

  // Clone headers dan atur Host header ke origin tujuan agar Cloudflare Pages mengenali vhost
  const headers = new Headers(incomingRequest.headers);
  headers.set('Host', targetUrl.hostname);
  headers.set('X-Forwarded-Host', url.hostname);
  headers.set('X-Forwarded-Proto', url.protocol.replace(':', ''));
  headers.set('X-Real-IP', incomingRequest.headers.get('CF-Connecting-IP') || '');

  const proxyInit = {
    method: incomingRequest.method,
    headers: headers,
    redirect: 'manual', // Biarkan redirect ditangani oleh browser jika ada
  };

  // Teruskan body jika ada (POST, PUT, PATCH, dsb)
  if (!['GET', 'HEAD'].includes(incomingRequest.method)) {
    proxyInit.body = incomingRequest.body;
  }

  const response = await fetch(targetUrl.toString(), proxyInit);

  // Buat response baru agar kita bisa memanipulasi headers jika perlu (misal Security Headers)
  const modifiedHeaders = new Headers(response.headers);
  
  // Security Headers Best Practice untuk Internal Enterprise
  if (url.pathname.startsWith('/internal')) {
    modifiedHeaders.set('X-Frame-Options', 'DENY');
    modifiedHeaders.set('X-Content-Type-Options', 'nosniff');
    modifiedHeaders.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    modifiedHeaders.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: modifiedHeaders,
  });
}
