import { registerTopBar } from './components/top-bar.js'
import { registerTouchScroll } from './components/touch-scroll.js'

window.__ModuleLoader__.load({
  id: '@local/dsh-ios-fixes',
  factory(require) {
    return {
      inject: ['slots'],
      apply(ctx) {
        registerTopBar(ctx, require('react'))
        registerTouchScroll(ctx)
      },
    }
  },
})
