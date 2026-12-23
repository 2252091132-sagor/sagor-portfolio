import "./globals.css";
export const metadata = { title: "Sagor Chandra Roy | IT Support Engineer", description: "IT infrastructure and systems support specialist in Dhaka." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html:
    `try{document.documentElement.dataset.theme=localStorage.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}` }} /></head><body>{children}</body></html>;
}
