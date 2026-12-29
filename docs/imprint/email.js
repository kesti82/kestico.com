// The address is not in the page itself, so that spam robots don't find it. It appears after a click.
const place = document.getElementById('email')
const button = document.createElement('button')
button.type = 'button'
button.textContent = 'Show email address'
button.addEventListener('click', () => {
  const address = ['info', 'kestico.com'].join(String.fromCharCode(64))
  const link = document.createElement('a')
  link.href = 'mailto:' + address
  link.textContent = address
  place.replaceChildren(link)
  link.focus()
})
place.replaceChildren(button)
