<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '../src';
</script>

<template>
  <UTooltip content="View the current version and changelog">
    <UButton size="sm">Version details</UButton>
  </UTooltip>
</template>
