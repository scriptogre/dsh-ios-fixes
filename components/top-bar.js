export function registerTopBar(ctx, React) {
  function renderTopBar() {
    if (navigator.standalone !== true) return null
    return React.createElement('div', {
      'aria-hidden': true,
      style: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 11,
        zIndex: 2147483647,
        pointerEvents: 'none',
        backgroundColor: 'var(--dsw-alias-bg-base, #fff)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
      },
    })
  }

  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: 'ios-fixes.top-bar',
    order: 100,
  }, renderTopBar))
}
