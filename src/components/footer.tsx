import instaWhite from '@/assets/insta-white.webp'

export function Footer() {
  return (
    <footer className="w-full h-min-27 bg-primary text-white py-4 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
        <h3 className="text-lg font-bold">Elite Home</h3>
          <div className="flex gap-4 md:gap-8 md:absolute md:left-1/2 md:-translate-x-1/2">
              <a href="#"><img src={instaWhite} alt="facebook" className="w-6 h-6" /></a>
              <a href="#"><img src={instaWhite} alt="instagram" className="w-6 h-6" /></a>
              <a href="#"><img src={instaWhite} alt="X" className="w-6 h-6" /></a>
          </div>
          <p className="text-xs text-white/70">&copy; 2026 Elite Home. Todos direitos reservados.</p>
    </footer>
  )
}
