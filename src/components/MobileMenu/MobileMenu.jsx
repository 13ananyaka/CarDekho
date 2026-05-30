import './MobileMenu.css'

function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="mobile-menu open" id="mobile-menu">
      <ul>
        <li><a href="#" onClick={onClose}>New Cars</a></li>
        <li><a href="#" onClick={onClose}>Used Cars</a></li>
        <li><a href="#" onClick={onClose}>News &amp; Reviews</a></li>
        <li><a href="#" onClick={onClose}>Videos</a></li>
        <li className="divider"></li>
        <li><a href="#" onClick={onClose}>Login / Register</a></li>
        <li><a href="#" onClick={onClose}>Select City</a></li>
      </ul>
    </div>
  )
}

export default MobileMenu
