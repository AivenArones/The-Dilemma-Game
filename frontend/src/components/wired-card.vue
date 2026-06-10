<template>
  <main>
    <wired-card elevation="5">
      <h1>wired-elements demo</h1>
    </wired-card>

  </main>
</template>

<script>
import "wired-elements";

</script>


<style scoped>
main {
  padding: 16px;
  text-align: center;
}

wired-card {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  display: block;
}

section {
  max-width: 400px;
  margin: 0 auto;
  padding: 60px 0;
}

wired-button {
  background: yellow;
  color: red;
  margin: 8px;
}
wired-input {
  width: 200px;
  font-family: inherit;
}
</style>
