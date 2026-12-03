<script setup lang="ts">
import { Link } from '@adonisjs/inertia/vue'
import { Head, usePage } from '@inertiajs/vue3'
import { CalendarClock, Eye, ListChecks, Vote } from '@lucide/vue'
import { computed } from 'vue'

const page = usePage()
const user = computed(() => page.props.user)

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

const features = [
  {
    title: 'Create polls',
    icon: ListChecks,
    description: 'Add up to 100 options, drag them into order and allow one or more choices.',
  },
  {
    title: 'Vote once',
    icon: Vote,
    description: 'Every account gets a single vote per poll, so results stay fair.',
  },
  {
    title: 'Control results',
    icon: Eye,
    description: 'Show results to everyone, only after voting, or keep them to yourself.',
  },
  {
    title: 'Set a deadline',
    icon: CalendarClock,
    description: 'Close a poll at a date and time you choose, or keep it open forever.',
  },
]
</script>

<template>
  <Head title="Home" />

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

      <Badge variant="secondary">Polls made simple</Badge>

      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">Ask anything with Polar</h1>

      <p class="max-w-xl text-lg text-muted-foreground">
        Create a poll in seconds, share it, and watch the votes come in.
      </p>

      <div class="flex gap-2">
        <template v-if="user">
          <Button as-child>
            <Link route="polls.create">Create a poll</Link>
          </Button>
          <Button as-child variant="outline">
            <Link route="polls.index">Browse polls</Link>
          </Button>
        </template>

        <template v-else>
          <Button as-child>
            <Link route="registration.create">Get started</Link>
          </Button>
          <Button as-child variant="outline">
            <Link route="session.create">Sign in</Link>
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
          View the source code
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
