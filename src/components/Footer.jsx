import { links } from '../data.js'
import { asset } from '../asset.js'

export default function Footer() {
  return (
    <footer>
      <p>&copy; 2026 KAHLEN ONG. ALL RIGHTS RESERVED.</p>
      <div className="footer-links">
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LINKEDIN
        </a>
        <a href={asset(links.resume)} download>
          RESUME
        </a>
      </div>
    </footer>
  )
}
