<script setup>
defineProps({ example: { type: String, default: 'Lorem ipsum' } })
</script>
<template>
  <section aria-labelledby="counts">
    <h2 id="counts">Packing bench</h2>
    <p>Count supplies before the afternoon shift.</p>
    <ul class="grid gap-4">
      <li><span class="rounded-full bg-muted p-3"><svg aria-hidden="true" width="16" height="16"><path d="M2 2h12v12H2z"/></svg></span> 6 boxes</li>
      <li><span class="p-3 rounded-full bg-muted"><svg aria-hidden="true" width="16" height="16"><circle cx="8" cy="8" r="7"/></svg></span> 3 rolls</li>
      <li><span class="inline-block"><svg aria-hidden="true" width="16" height="16"><path d="M1 2h14v5H1z"/></svg></span> 8 labels</li>
    </ul>
  </section>
</template>
