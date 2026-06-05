<template>
  <div class="video-card" @click="$emit('play', video)">
    <div class="thumbnail" :style="{ backgroundColor: getColor() }">
      <img 
        v-if="video.thumbnailUrl" 
        :src="video.thumbnailUrl" 
        alt="thumbnail"
      />
      <div v-else class="placeholder">
        ▶
      </div>
    </div>
    <div class="info">
      <h3>{{ video.title }}</h3>
      <p class="meta">{{ video.views || '999k views' }} • {{ formatDate(video.uploadDate) }}</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({ video: Object })
const emit = defineEmits(['play'])

const colors = ['#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

const getColor = () => {
  if (props.video.thumbnailUrl) return ''
  return colors[props.video.id % colors.length]
}

const formatDate = (dateStr) => {
  if (!dateStr) return 'Just now'
  const days = Math.floor((Date.now() - new Date(dateStr)) / (86400000))
  return days < 1 ? 'Just now' : `${days} days ago`
}
</script>

<style scoped>
.video-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: 0.3s;
}

.video-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.15);
}

.thumbnail {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder {
  color: white;
  font-size: 60px;
  font-weight: bold;
  opacity: 0.9;
}

.info {
  padding: 14px;
}

.info h3 {
  margin: 0 0 6px 0;
  font-size: 1.05rem;
  color: #1f2937;
}

.meta {
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0;
}
</style>