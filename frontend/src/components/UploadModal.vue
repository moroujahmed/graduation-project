<template>
  <div class="modal">
    <div class="modal-content">
      <h2>Upload New Video</h2>
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label>Title <span class="req">*</span></label>
          <input v-model="form.title" type="text" required />
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea v-model="form.description" rows="3"></textarea>
        </div>

        <div class="form-group">
          <label>Category</label>
          <input v-model="form.category" type="text" placeholder="e.g. Education" />
        </div>

        <div class="form-group">
          <label>Quality <span class="req">*</span></label>
          <select v-model="form.quality" required>
            <option value="">Select</option>
            <option value="360p">360p</option>
            <option value="720p">720p</option>
            <option value="1080p">1080p</option>
          </select>
        </div>

        <div class="form-group">
          <label>Video File <span class="req">*</span></label>
          <input type="file" @change="handleVideoSelect" accept="video/*" required />
          <div v-if="videoPreview" class="preview"><video :src="videoPreview" controls></video></div>
        </div>

        <div class="form-group">
          <label>Thumbnail <span class="req">*</span></label>
          <input type="file" @change="handleThumbnailSelect" accept="image/*" required />
          <div v-if="thumbnailPreview" class="preview"><img :src="thumbnailPreview" alt="thumb" /></div>
        </div>

        <div class="buttons">
          <button type="button" @click="$emit('close')">Cancel</button>
          <button type="submit" class="primary">Upload</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['close', 'video-uploaded'])

const form = ref({
  title: '', description: '', category: '', quality: ''
})

const videoFile = ref(null)
const thumbnailFile = ref(null)
const videoPreview = ref('')
const thumbnailPreview = ref('')

const handleVideoSelect = (e) => {
  videoFile.value = e.target.files[0]
  if (videoFile.value) videoPreview.value = URL.createObjectURL(videoFile.value)
}

const handleThumbnailSelect = (e) => {
  thumbnailFile.value = e.target.files[0]
  if (thumbnailFile.value) thumbnailPreview.value = URL.createObjectURL(thumbnailFile.value)
}

const submitForm = () => {
  if (!form.value.title || !form.value.quality || !videoFile.value || !thumbnailFile.value) {
    alert("Please fill all required fields!")
    return
  }

  const newVideo = {
    id: Date.now(),
    title: form.value.title,
    description: form.value.description || "No description",
    category: form.value.category || "General",
    quality: form.value.quality,
    videoUrl: URL.createObjectURL(videoFile.value),
    thumbnailUrl: URL.createObjectURL(thumbnailFile.value),
    uploadDate: new Date().toISOString()
  }

  emit('video-uploaded', newVideo)
  emit('close')
}
</script>

<style scoped>
/* نفس الـ CSS السابق تقريباً - أضيفيه لاحقاً إذا احتجتي */
.modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.modal-content { background: #1a1a1a; padding: 25px; border-radius: 12px; width: 90%; max-width: 550px; }
.primary { background: #00bfff; color: white; }
.preview { margin-top: 10px; max-height: 200px; }
</style>