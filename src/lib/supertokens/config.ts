/**
 * SuperTokens Core & Third-Party Configuration with Cloudflare D1 Guard
 * 
 * Fitur Utama:
 * 1. OAuth Part Three: Google Workspace, GitHub Enterprise, Microsoft / Azure AD, Corporate SSO
 * 2. NO PUBLIC REGISTER (Strict Pre-Provisioning):
 *    Sebelum session SuperTokens diterbitkan, hook 'signInUp' memvalidasi email terhadap
 *    database Cloudflare D1. Jika akun belum di-pre-register oleh admin, request dibatalkan!
 * 3. Role-Based Access Control (RBAC):
 *    Role disematkan langsung dari record Cloudflare D1 (Super Admin, Tech Lead, PM, Developer).
 */

export const SUPERTOKENS_ENV = {
  appName: process.env.NEXT_PUBLIC_SUPERTOKENS_APP_NAME || "BlankOn IMS",
  apiDomain: process.env.NEXT_PUBLIC_SUPERTOKENS_API_DOMAIN || "https://www.blankon.tech",
  websiteDomain: process.env.NEXT_PUBLIC_SUPERTOKENS_WEBSITE_DOMAIN || "https://www.blankon.tech",
  apiBasePath: "/internal/api/auth",
  websiteBasePath: "/internal/login",
  connectionURI: process.env.SUPERTOKENS_CONNECTION_URI || "https://try.supertokens.com",
};

/**
 * Konfigurasi Referensi Backend SuperTokens (Node.js / Cloudflare Worker Engine)
 * Kode ini ditempatkan di backend handler SuperTokens untuk memvalidasi D1:
 */
export const backendConfigExample = `
import SuperTokens from "supertokens-node";
import Session from "supertokens-node/recipe/session";
import ThirdParty from "supertokens-node/recipe/thirdparty";
import UserRoles from "supertokens-node/recipe/userroles";

export function initSuperTokens(env: { DB: D1Database }) {
  SuperTokens.init({
    framework: "custom",
    supertokens: {
      connectionURI: "${SUPERTOKENS_ENV.connectionURI}",
    },
    appInfo: {
      appName: "${SUPERTOKENS_ENV.appName}",
      apiDomain: "${SUPERTOKENS_ENV.apiDomain}",
      websiteDomain: "${SUPERTOKENS_ENV.websiteDomain}",
      apiBasePath: "${SUPERTOKENS_ENV.apiBasePath}",
      websiteBasePath: "${SUPERTOKENS_ENV.websiteBasePath}",
    },
    recipeList: [
      UserRoles.init(),
      Session.init({
        cookieSameSite: "lax",
        cookieSecure: true,
      }),
      ThirdParty.init({
        signInAndUpFeature: {
          providers: [
            // 1. Google Workspace
            ThirdParty.Google({
              clientId: process.env.GOOGLE_CLIENT_ID!,
              clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            }),
            // 2. GitHub Enterprise / Org
            ThirdParty.Github({
              clientId: process.env.GITHUB_CLIENT_ID!,
              clientSecret: process.env.GITHUB_CLIENT_SECRET!,
            }),
            // 3. Microsoft 365 / Azure AD
            ThirdParty.ActiveDirectory({
              clientId: process.env.MICROSOFT_CLIENT_ID!,
              clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
              directoryId: process.env.AZURE_TENANT_ID || "common",
            }),
            // 4. Custom Corporate SAML / OIDC SSO
            ThirdParty.CustomProvider({
              config: {
                thirdPartyId: "blankon-sso",
                name: "BlankOn Corporate SSO",
                clients: [{
                  clientId: process.env.SSO_CLIENT_ID || "blankon-sso-client",
                  clientSecret: process.env.SSO_CLIENT_SECRET || "blankon-sso-secret",
                }],
                authorizationEndpoint: "https://sso.blankon.tech/oauth2/authorize",
                tokenEndpoint: "https://sso.blankon.tech/oauth2/token",
                userInfoEndpoint: "https://sso.blankon.tech/oauth2/userinfo",
              }
            })
          ],
        },

        // ========================================================================
        // ATURAN KRUSIAL: BLOKIR REGISTRASI MANDIRI (NO-SIGNUP ENFORCEMENT)
        // ========================================================================
        override: {
          functions: (originalImplementation) => ({
            ...originalImplementation,

            // Hook ini dicegat setiap kali seseorang mencoba login via Google/GitHub/MS/SSO
            signInUp: async function (input) {
              const email = input.email.toLowerCase();

              // 1. Query ke Cloudflare D1 Database
              const query = "SELECT * FROM employees WHERE email = ? AND status = 'ACTIVE' LIMIT 1";
              const employee = await env.DB.prepare(query).bind(email).first();

              // 2. JIKA EMAIL TIDAK ADA DI CLOUDFLARE D1:
              // Langsung tolak dan batalkan pembuatan akun! Registrasi mandiri DILARANG.
              if (!employee) {
                // Catat ke audit log D1
                await env.DB.prepare(
                  "INSERT INTO auth_audit_logs (id, email, provider, status, reason) VALUES (?, ?, ?, ?, ?)"
                ).bind(
                  crypto.randomUUID(),
                  email,
                  input.thirdPartyId,
                  "BLOCKED_UNREGISTERED",
                  "Percobaan login ditolak: Akun belum didaftarkan oleh Pengelola Sistem BlankOn IMS"
                ).run();

                throw new Error(
                  "ACCESS_DENIED: Akun Anda belum terdaftar oleh Administrator di Cloudflare D1. Registrasi publik dinonaktifkan."
                );
              }

              // 3. JIKA EMAIL TERDAFTAR DI D1: Lanjutkan autentikasi SuperTokens
              const response = await originalImplementation.signInUp(input);

              if (response.status === "OK") {
                // Sinkronkan role karyawan dari D1 ke SuperTokens session
                await UserRoles.addRoleToUser(response.user.id, employee.role as string);

                // Update timestamp last_login di D1
                await env.DB.prepare(
                  "UPDATE employees SET last_login_at = CURRENT_TIMESTAMP WHERE email = ?"
                ).bind(email).run();

                // Catat log sukses
                await env.DB.prepare(
                  "INSERT INTO auth_audit_logs (id, email, provider, status, reason) VALUES (?, ?, ?, ?, ?)"
                ).bind(
                  crypto.randomUUID(),
                  email,
                  input.thirdPartyId,
                  "SUCCESS",
                  "Login berhasil dengan role: " + employee.role
                ).run();
              }

              return response;
            },
          }),
        },
      }),
    ],
  });
}
`;
