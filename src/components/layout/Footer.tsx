import { MapPin, Github, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Description */}
          <div className="flex items-center gap-3">
            <img src="./img/jclean.png" alt="Logo" width={50} />
            <div>
              <h3 className="font-semibold text-foreground">Pemetaan TPA Jawa Barat</h3>
              <p className="text-sm text-muted-foreground">
                By Kelompok JClean
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://sipsn.kemenlh.go.id/sipsn/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              SIPSN Kemenlh
            </a>
            <a
              href="#"
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              Source Code
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 SIG Project. Data bersumber dari Badan Pusat Statistik.
          </p>
        </div>
      </div>
    </footer>
  );
}
