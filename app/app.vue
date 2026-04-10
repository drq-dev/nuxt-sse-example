<script lang="ts" setup>
const { status, data, error, statusClass } = useSseStream();

function useSseStream() {
  const { status, data, error, open, close } = useEventSource(
    "/api/stream",
    [],
    {
      immediate: false,
    },
  );

  const statusClass = computed(() => {
    if (status.value === "OPEN") return "status-open";
    if (status.value === "CLOSED") return "status-closed";
    return "";
  });

  onMounted(() => {
    open();
  });
  onUnmounted(() => {
    close();
  });

  return {
    status,
    data,
    error,
    statusClass,
  };
}
</script>

<template>
  <div class="container">
    <NuxtRouteAnnouncer />
    <div class="card">
      <h1 class="title">Nuxt SSE Example</h1>
      <div class="info">
        <span class="label">Counter:</span>
        <span class="value">{{ data ?? "-" }}</span>
      </div>
      <div class="info">
        <span class="label">Status:</span>
        <span :class="['value', statusClass]">{{ status }}</span>
      </div>
      <div v-if="error" class="error">
        <span class="label">Error:</span>
        <span class="value">{{ error }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  font-family: system-ui;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(120deg, #f0f4ff 0%, #e0e7ff 100%);
}

.card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 24px rgba(60, 60, 120, 0.08);
  padding: 2.5rem 2.5rem 2rem 2.5rem;
  min-width: 340px;
  max-width: 90vw;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  color: #3b3b6d;
  margin-bottom: 1.5rem;
  text-align: center;
}

.info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 1.15rem;
}

.label {
  color: #6b7280;
  font-weight: 500;
}

.value {
  font-weight: 600;
  color: #3730a3;
}

.status-open {
  color: #16a34a;
}

.status-closed {
  color: #dc2626;
}

.error {
  background: #fee2e2;
  color: #b91c1c;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-top: 1rem;
  font-size: 1rem;
}
</style>
