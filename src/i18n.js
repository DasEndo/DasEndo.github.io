import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { messages } from './content/messages.js';
import { defaultLocale, localize } from './locale.js';

export * from './locale.js';

export function useI18n() {
  const route = useRoute();
  const locale = computed(() => route.meta.locale ?? defaultLocale);
  const t = computed(() => messages[locale.value]);
  return { locale, t, l: value => localize(value, locale.value) };
}
