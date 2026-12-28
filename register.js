const statusLine = document.querySelector('#offline')
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(reg => {
    const report = () => {
      if (reg.installing) reg.installing.addEventListener('statechange', e => {
        if (e.target.state === 'redundant' && !reg.active) statusLine.textContent = '离线缓存失败，请联网刷新'
      })
    }
    report()
    reg.addEventListener('updatefound',report)
    return navigator.serviceWorker.ready
  }).then(() => statusLine.textContent = '✓ 可离线查看')
    .catch(() => statusLine.textContent = '离线缓存不可用')
} else statusLine.textContent = '仅在线查看'
