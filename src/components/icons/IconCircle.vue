<template>
  <svg class="status-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
    <g id="SVGRepo_iconCarrier">
      <circle cx="8" cy="8" r="8" fill="currentColor"></circle>
    </g>
  </svg>
</template>

<style lang="scss" scoped>
svg {
  width: 20px;
  height: auto;
}

.DRAFT {
  color: #949494;
}

.READY,
.SENT {
  color: #00c800;
}

.in-review {
  color: orange;
}

.DECLINED {
  color: red;
}
</style>
