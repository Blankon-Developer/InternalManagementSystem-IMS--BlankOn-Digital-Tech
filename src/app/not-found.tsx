import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { DISPLAY, MONO, BODY } from "@/lib/utils";

export const metadata = {
  title: "404 - Halaman Tidak Ditemukan | BlankOn IMS",
};

export default function NotFound() {
  return (
    <div
      style={BODY}
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-foreground text-center relative transition-colors duration-200"
    >
      <div className="relative z-10 max-w-md w-full space-y-6 flex flex-col items-center">
        {/* Logo Adaptif BlankOn Digital Tech */}
        <div className="h-8 w-auto flex items-center justify-center">
          <Image
            src="https://www.blankon.tech/BlankOn%20Logo.svg"
            alt="Logo BlankOn Digital Tech"
            width={140}
            height={32}
            priority
            className="h-8 w-auto object-contain dark:hidden"
          />
          <Image
            src="https://www.blankon.tech/BlankOn%20Logo%20Dark-Mode.svg"
            alt="Logo BlankOn Digital Tech Dark"
            width={140}
            height={32}
            priority
            className="h-8 w-auto object-contain hidden dark:block"
          />
        </div>

        {/* Badge Status */}
        <div
          style={MONO}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-foreground text-xs font-semibold"
        >
          <AlertCircle
            className="w-3.5 h-3.5"
            style={{ color: "var(--accent-color)" }}
          />
          <span>404 // RUTE TIDAK DITEMUKAN</span>
        </div>

        {/* Judul & Deskripsi */}
        <div className="space-y-2">
          <h1
            style={DISPLAY}
            className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
          >
            Halaman Internal Tidak Ditemukan
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
            Rute atau endpoint internal yang Anda tuju tidak terdaftar atau telah dipindahkan dalam arsitektur sistem BlankOn IMS.
          </p>
        </div>

        {/* Tombol Kembali */}
        <div className="pt-2">
          <Link
            href="/"
            style={MONO}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background text-xs font-semibold shadow-sm hover:opacity-90 transition-all hover:scale-[1.01] active:scale-[0.99]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Ikhtisar IMS</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
