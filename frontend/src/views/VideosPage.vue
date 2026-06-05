<template>
  <div class="videos-page">
    <header>
      <div class="logo">
        <span class="play">▶</span> Videx
      </div>
      <button @click="goToUpload" class="add-btn">Add Video</button>
    </header>

    <main>
      <h2>Videos</h2>
      <div class="video-grid">
        <!-- Real uploaded videos (appear first) -->
        <VideoCard
          v-for="video in videos"
          :key="video.id"
          :video="video"
          @play="playVideo"
        />

        <!-- 12 Placeholder cards like the picture -->
        <VideoCard
          v-for="(card, index) in placeholderCards"
          :key="'placeholder-' + index"
          :video="card"
          @play="playVideo"
        />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import VideoCard from '../components/VideoCard.vue'

const router = useRouter()
const videos = ref([])

const placeholderCards = [
  { id: 101, title: "Arsenal wins the premier league after 22 years.", views: "999k", uploadDate: "2026-05-20" },
  { id: 102, title: "Manchester City lost its 2nd Consecutive premier league title", views: "999k", uploadDate: "2026-05-19" },
  { id: 103, title: "Manchester United fun faints after Arsenal was declared winners of ...", views: "999k", uploadDate: "2026-05-18" },
  { id: 104, title: "UCL 2026 Finals referee to be investigated over bribery allegations...", views: "999k", uploadDate: "2026-05-15" },
  { id: 105, title: "Refactory launches an AI powered Job board", views: "999k", uploadDate: "2026-03-10" },
  { id: 106, title: "Who won the Spelling Bee 2026 finals?", views: "999k", uploadDate: "2026-05-22" },
  { id: 107, title: "Learn Python programming with Jajja Ozzy.", views: "999k", uploadDate: "2026-05-10" },
  { id: 108, title: "Learn socket programming using the Node.JS framework", views: "999k", uploadDate: "2026-05-05" },
  { id: 109, title: "New technology changes the future of education", views: "999k", uploadDate: "2026-05-12" },
  { id: 110, title: "Amazing goals from African Cup of Nations", views: "999k", uploadDate: "2026-05-08" },
  { id: 111, title: "How to become a successful software engineer", views: "999k", uploadDate: "2026-04-28" },
  { id: 112, title: "The rise of artificial intelligence in 2026", views: "999k", uploadDate: "2026-05-01" }
]

const goToUpload = () => {
  router.push('/upload')
}

const playVideo = (video) => {
  alert(`Playing: ${video.title}`)
}

onMounted(() => {
  const saved = localStorage.getItem('videos')
  if (saved) videos.value = JSON.parse(saved)
})
</script>

<style scoped>
.videos-page {
  background: #f8f9fa;
  min-height: 100vh;
}

header {
  background: white;
  padding: 1rem 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.logo {
  font-size: 2.3rem;
  font-weight: bold;
  color: #e6002e;
}

.play {
  color: #e6002e;
}

.add-btn {
  background: transparent;
  color: #e6002e;
  border: 2px solid #e6002e;
  padding: 10px 26px;
  border-radius: 30px;
  font-weight: 600;
  cursor: pointer;
}

.add-btn:hover {
  background: #e6002e;
  color: white;
}

h2 {
  padding: 30px 5% 20px;
  font-size: 1.8rem;
  color: #222;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  padding: 0 5% 40px;
}
</style>