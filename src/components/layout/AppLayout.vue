<script setup>
import { ref } from "vue";
import Sidebar from "./Sidebar.vue";
import Topbar from "./Topbar.vue";

const mobileOpen = ref(false);
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900">
    <div class="flex min-h-screen">
      <Sidebar class="hidden md:flex" />
      <Sidebar
        v-if="mobileOpen"
        mobile
        class="md:hidden"
        @navigate="mobileOpen = false"
        @close="mobileOpen = false"
      />
      <div
        v-if="mobileOpen"
        class="fixed inset-0 z-[1100] bg-slate-900/30 md:hidden"
        @click="mobileOpen = false"
      />

      <div class="flex min-w-0 flex-1 flex-col">
        <Topbar @toggle-menu="mobileOpen = !mobileOpen" />
        <main class="flex-1 overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
          <div class="mx-auto w-full max-w-[1400px]">
            <slot />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
