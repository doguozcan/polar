<script setup lang="ts">
import { Link } from '@adonisjs/inertia/vue'
import { Head, usePage } from '@inertiajs/vue3'
import { CalendarClock, Eye, ListChecks, Vote } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from '~/lib/i18n'

const page = usePage()
const user = computed(() => page.props.user)
const { t } = useI18n()

const year = new Date().getFullYear()

const snowflakes = [
  { left: '8%', size: '0.9rem', duration: '7s', delay: '0s' },
  { left: '22%', size: '0.6rem', duration: '9s', delay: '2s' },
  { left: '36%', size: '1.1rem', duration: '8s', delay: '4s' },
  { left: '52%', size: '0.7rem', duration: '10s', delay: '1s' },
  { left: '66%', size: '1rem', duration: '7.5s', delay: '3s' },
  { left: '80%', size: '0.6rem', duration: '9.5s', delay: '5s' },
  { left: '92%', size: '0.8rem', duration: '8.5s', delay: '0.5s' },
]

const features = computed(() =>
  [
    { key: 'create', icon: ListChecks },
    { key: 'vote', icon: Vote },
    { key: 'results', icon: Eye },
    { key: 'deadline', icon: CalendarClock },
  ].map(({ key, icon }) => ({
    icon,
    title: t(`home.features.${key}.title`),
    description: t(`home.features.${key}.description`),
  }))
)
</script>

<template>
  <Head :title="t('home.title')" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-12 py-12">
    <section class="flex flex-col items-center text-center gap-6">
      <div class="relative h-40 w-64 overflow-hidden" aria-hidden="true">
        <span
          v-for="(flake, index) in snowflakes"
          :key="index"
          class="snowflake absolute -top-4 text-muted-foreground"
          :style="{
            left: flake.left,
            fontSize: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }"
        >
          ❄
        </span>

        <span class="bear absolute inset-x-0 bottom-2 text-8xl">🐻‍❄️</span>
      </div>

      <Badge variant="secondary">{{ t('home.badge') }}</Badge>

      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">{{ t('home.heading') }}</h1>

      <p class="max-w-xl text-lg text-muted-foreground">
        {{ t('home.subheading') }}
      </p>

      <div class="flex gap-2">
        <template v-if="user">
          <Button as-child>
            <Link route="polls.create">{{ t('home.createPoll') }}</Link>
          </Button>
          <Button as-child variant="outline">
            <Link route="polls.index">{{ t('home.browsePolls') }}</Link>
          </Button>
        </template>

        <template v-else>
          <Button as-child>
            <Link route="registration.create">{{ t('home.getStarted') }}</Link>
          </Button>
          <Button as-child variant="outline">
            <Link route="session.create">{{ t('home.signIn') }}</Link>
          </Button>
        </template>
      </div>
    </section>

    <Separator />

    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card v-for="feature in features" :key="feature.title">
        <CardHeader>
          <component :is="feature.icon" class="size-5 text-muted-foreground" />
          <CardTitle>{{ feature.title }}</CardTitle>
          <CardDescription>{{ feature.description }}</CardDescription>
        </CardHeader>
      </Card>
    </section>

    <Separator />

    <footer
      class="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground"
    >
      <div class="flex items-center gap-2">
        <Award class="size-3" />
        <span>© {{ year }} Polar</span>
      </div>

      <Button as-child variant="ghost" size="sm">
        <a href="https://github.com/doguozcan/polar" target="_blank" rel="noopener noreferrer">
          <GitHub />
          {{ t('home.viewSource') }}
        </a>
      </Button>
    </footer>
  </div>
</template>

<style scoped>
.bear {
  display: inline-block;
  animation: bear-wave 3s ease-in-out infinite;
  transform-origin: bottom center;
}

.snowflake {
  opacity: 0;
  animation: snow-fall linear infinite;
}

@keyframes bear-wave {
  0%,
  100% {
    transform: translateY(0) rotate(-4deg);
  }
  50% {
    transform: translateY(-10px) rotate(4deg);
  }
}

@keyframes snow-fall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(11rem) rotate(180deg);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bear,
  .snowflake {
    animation: none;
  }
  .snowflake {
    opacity: 0.6;
    top: 30%;
  }
}
</style>
