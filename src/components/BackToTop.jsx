import Icon from './Icon.jsx'
import { useScrolled } from '../hooks.js'

export default function BackToTop() {
  const show = useScrolled(600)
  return (
    <a href="#top" className={`totop ${show ? 'is-on' : ''}`} aria-label="Back to top"><Icon name="arrow" size={20} /></a>
  )
}
