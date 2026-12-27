<template>
  <aside class="unmaintained vp-doc" aria-label="Project status">
    <div class="warning custom-block">
      <p class="custom-block-title">Chukti is no longer maintained</p>
      <p>
        There will be no new features, fixes or security updates. New Forge +
        Anvil projects currently fail to start. For new projects, use the tests
        built into
        <a href="https://hardhat.org/docs/guides/testing">Hardhat 3</a> or
        <a href="https://getfoundry.sh/forge/testing">Foundry</a>.
      </p>
    </div>
  </aside>
</template>

<style scoped>
.unmaintained {
  margin-bottom: 32px;
}

.unmaintained.on-home {
  max-width: 1152px;
  margin: 24px auto 0;
  padding: 0 24px;
}

@media (min-width: 1280px) {
  .unmaintained.on-home {
    padding: 0;
  }
}
</style>
