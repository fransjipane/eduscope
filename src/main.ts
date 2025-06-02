import './assets/main.scss'

import { createApp, type DirectiveBinding } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { PiniaColada } from '@pinia/colada'

const app = createApp(App)
app.directive('ellipsis', {
    mounted(el: HTMLElement, bindings: DirectiveBinding<{ length: number; symbol: string }>) {
        if (el.innerText.length > bindings.value.length) {
          el.innerText = el.innerText.substring(0, bindings.value.length) + bindings.value.symbol
        }
    }
})

app.use(createPinia())
app.use(PiniaColada, {})
app.use(router)

app.mount('#app')
