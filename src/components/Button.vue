<template>
  <component
    :is="component"
    v-bind="{ ...componentProps, ...$attrs }"
    :disabled="isDisabled"
    :class="classes"
  >
    <template v-if="isLoading">
      <span class="flex items-center gap-2">
        <IconLoadingSpinner />
        Loading...
      </span>
    </template>
    <template v-else>
      <slot />
    </template>
  </component>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { RouterLink } from 'vue-router'

import IconLoadingSpinner from '@/assets/icons/IconLoadingSpinner.vue'
import { cn } from '@/lib/utils/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  ['text-white! ', 'flex! align-center! items-center!', 'cursor-pointer!'],
  {
    variants: {
      variant: {
        'solid-primary': 'bg-primary',
        'outline-primary':
          'border border-primary text-primary! font-medium text-[13px]! leading-5! py-0.75! gap-1!',
        outline: 'border border-neutral-500! text-primary! font-medium!',
        'link-primary': '',
        "solid-white" : "bg-white"
      } as const,

      size: {
        xs: 'py-1 px-1.5 text-body-xs',
        sm: 'py-2 px-2.5 text-body-sm',
        md: 'p-2.5 gap-2 text-body-sm',
        lg: '',
      },

      shape: {
        rounded: 'rounded-lg',
        circle: 'rounded-full p-2',
      },

      fullWidth: {
        true: 'w-full',
      },
      shadow: {
        true: 'shadow-btn!',
      },
    },

    defaultVariants: {
      variant: 'solid-primary',
      size: 'md',
      shape: 'rounded',
    },
  },
)
type ButtonVariants = VariantProps<typeof buttonVariants>

type Props = {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  shape?: ButtonVariants['shape']
  isLoading?: boolean
  // polymorphic
  to?: string
  href?: string
  target?: '_blank' | '_self'
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
  variant: 'solid-primary',
  size: 'md',
  shape: 'rounded',
})

const attrs = useAttrs()

const component = computed(() => {
  if (props.to) return RouterLink
  if (props.href) return 'a'
  return 'button'
})

const componentProps = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href, target: props.target }
  return { type: 'button' }
})

const isDisabled = computed(() => {
  return props.isLoading || (attrs as any).disabled
})

const computedVariant = computed(() => {
  if (props.to) {
    return 'link-primary'
  }
  return props.variant
})
const externalClass = computed(() => attrs.class)

const classes = computed(() =>
  cn(
    buttonVariants({
      variant: computedVariant.value,
      size: props.size,
      shape: props.shape,
      fullWidth: (attrs as any).class?.includes('w-full') || 'false',
    }),
    externalClass,
  ),
)
</script>
