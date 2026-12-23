import { fontVariables } from "@/lib/fonts";

// Root layout for the pages outside the locale tree: the "/" redirect and /lody/.
export default function StandaloneLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
