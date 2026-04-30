// src/components/Footer.jsx

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-6 border-t border-[#1a1a1a] px-[60px] py-20 text-center max-md:px-5 max-md:py-10">
      <div className="flex items-center gap-12 max-md:flex-wrap max-md:justify-center max-md:gap-6">
        <a className="footer-link" href="https://www.instagram.com/spira_records/" target="_blank">
          Instagram
        </a>
        <a className="footer-link" href="https://spirarecords.bandcamp.com" target="_blank">
          Bandcamp
        </a>
        <a className="footer-link" href="https://soundcloud.com/spira-records" target="_blank">
          SoundCloud
        </a>
      </div>
    </footer>
  );
}