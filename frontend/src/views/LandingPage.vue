<template>
  <div class="landing">
    <div class="content">
      <h1>
        <span class="logo">▶</span> Videx
      </h1>
      <button @click="goToVideos" class="join-btn">JOIN</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToVideos = () => {
  // No prompt, no name asking - go directly
  router.push('/videos')
}
</script>

<style scoped>
.landing {
  height: 100vh;
  background: white;           /* Changed to white */
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;                 /* Changed text color to dark for white background */
  text-align: center;
}

.content h1 {
  font-size: 5.5rem;
  margin-bottom: 3rem;
  color: #ff2d55;
  font-weight: bold;
}

.logo {
  font-size: 5rem;
  margin-right: 10px;
}

.join-btn {
  padding: 18px 70px;
  font-size: 1.4rem;
  background: transparent;
  color: #ff2d55;
  border: 3px solid #ff2d55;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: bold;
}

.join-btn:hover {
  background: #ff2d55;
  color: white;
  transform: scale(1.05);
}
</style>