// Talk without leaving the view, the way Rust does it: press T, type along the
// bottom left while the world stays in sight, Enter to send, T again to close. Words fade once
// they have had time to be read, and come back whenever you open the line.
const readMs = 12000,
  keep = 100

export function attachTalk({ box, log, form, line, view, say, hold }) {
  let active = false
  function open() {
    // Already open but the keys went elsewhere? Take them back.
    if (active) return line.focus()
    active = true
    hold()
    box.classList.add('open')
    line.focus()
    log.scrollTop = log.scrollHeight
  }
  function close() {
    if (!active) return
    active = false
    line.value = ''
    line.blur()
    box.classList.remove('open')
    log.scrollTop = log.scrollHeight
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    const text = line.value.trim()
    if (text) say(text)
    close()
  }
  // Letters typed here are words, not footsteps.
  line.addEventListener('keydown', (e) => {
    e.stopPropagation()
    // T closes an empty line, as it opened it. Mid-sentence it is only a letter.
    const toggle = e.key.toLowerCase() === 't' && !line.value && !e.repeat && !e.ctrlKey && !e.metaKey
    if (toggle) e.preventDefault()
    if (toggle || e.key === 'Escape') close()
  })
  line.addEventListener('blur', close)
  // Browsers keep the first Escape for themselves while the mouse is captured.
  const doc = view.ownerDocument
  doc.addEventListener('pointerlockchange', () => {
    if (doc.pointerLockElement !== view) close()
  })
  // Speech is untrusted text: always textContent, never markup.
  function add(name, text, kind = 'Human') {
    const p = doc.createElement('p'),
      who = doc.createElement('b')
    who.className = kind.toLowerCase()
    who.textContent = name + (kind === 'Agent' ? ' · AI' : '')
    p.append(who, ' ' + text)
    log.append(p)
    while (log.children.length > keep) log.firstChild.remove()
    log.scrollTop = log.scrollHeight
    setTimeout(() => p.classList.add('read'), readMs)
  }
  return {
    open,
    close,
    add,
    get active() {
      return active
    },
  }
}
