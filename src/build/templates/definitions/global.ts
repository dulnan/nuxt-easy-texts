import { defineStaticTemplate } from './../defineTemplate'

/**
 * Imports and exports the user's client options file.
 */
export default defineStaticTemplate(
  { path: 'nuxt-easy-texts/global' },
  () => {
    return 'export {}'
  },
  (helper) => {
    return `import type { EasyTextsFunctions, NuxtEasyTextsApp } from ${JSON.stringify(helper.paths.runtimeTypes)}

// Augment 'vue' only, as Vue, vue-router and Nuxt do. Do not also augment
// '@vue/runtime-core': once a 'vue' augmentation of an interface is merged
// before a '@vue/runtime-core' one, TypeScript keeps two copies of it, and
// later 'vue' augmentations no longer reach the copy vue-tsc reads templates
// from. That hides $route and Nuxt's template auto-imports.
declare module 'vue' {
  interface ComponentCustomProperties extends EasyTextsFunctions { }
}

declare module '#app' {
  interface NuxtAppWithEasyTexts {
    $nuxtEasyTexts: NuxtEasyTextsApp
  }

  interface NuxtApp extends EasyTextsFunctions, NuxtAppWithEasyTexts { }
}
`
  },
)
