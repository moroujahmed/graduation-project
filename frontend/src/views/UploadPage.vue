<template>
  <div class="upload-page">
    <header>
      <div class="logo">▶ Videx</div>
      <button @click="goBack" class="back-btn">← Back</button>
    </header>

    <div class="upload-container">
      <h1>Upload your video</h1>

      <form @submit.prevent="handleUpload">
        <div class="form-grid">
          <div class="left-form">
            <div class="form-group">
              <label>Video Title</label>
              <input v-model="form.title" type="text" placeholder="Enter video title" :class="{ error: errors.title }" />
              <small v-if="errors.title" class="error-msg">Required field</small>
            </div>

            <div class="form-group">
              <label>Description (Optional)</label>
              <textarea v-model="form.description" rows="4" placeholder="Write a short description..."></textarea>
            </div>

            <div class="form-group">
              <label>Video quality</label>
              <select v-model="form.quality" :class="{ error: errors.quality }">
                <option value="">Select Quality</option>
                <option value="360p">360p</option>
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
              </select>
              <small v-if="errors.quality" class="error-msg">Required field</small>
            </div>

            <div class="form-group">
              <label>Date of Publishing</label>
              <input type="date" v-model="form.publishDate" />
            </div>
          </div>

          <div class="right-form">
            <!-- Video -->
            <div class="upload-area" @click="triggerVideoUpload">
              <input type="file" ref="videoInput" @change="handleVideoSelect" accept="video/*" hidden />
              <div v-if="videoPreview" class="preview-box">
                <video :src="videoPreview" controls></video>
              </div>
              <div v-else class="upload-placeholder">
                <div class="cloud">☁️</div>
                <p>Upload video.</p>
              </div>
            </div>

            <!-- Thumbnail -->
            <div class="upload-area" @click="triggerThumbnailUpload">
              <input type="file" ref="thumbInput" @change="handleThumbnailSelect" accept="image/*" hidden />
              <div v-if="thumbnailPreview" class="preview-box thumb-box">
                <img :src="thumbnailPreview" alt="Thumbnail" />
              </div>
              <div v-else class="upload-placeholder">
                <div class="cloud">☁️</div>
                <p>Upload Thumbnail</p>
              </div>
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          class="upload-btn"
          :class="{ uploading: isSubmitting }"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Uploading...' : 'UPLOAD' }}
        </button>
      </form>
    </div>

    <!-- Success Message -->
    <div v-if="showSuccess" class="success-overlay">
      <div class="success-box">
        <div class="success-icon">✅</div>
        <h3>Video uploaded successfully!</h3>
        <p>Your video has been added to your list.</p>
        <button @click="closeSuccess" class="success-btn">Go to My Videos</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({ title: '', description: '', quality: '', publishDate: '' })
const errors = ref({ title: false, quality: false })

const videoFile = ref(null)
const thumbnailFile = ref(null)
const videoPreview = ref('')
const thumbnailPreview = ref('')

const showSuccess = ref(false)
const isSubmitting = ref(false)

const videoInput = ref(null)
const thumbInput = ref(null)

const triggerVideoUpload = () => videoInput.value.click()
const triggerThumbnailUpload = () => thumbInput.value.click()

const handleVideoSelect = (e) => {
  const file = e.target.files[0]
  if (file) {
    videoFile.value = file
    videoPreview.value = URL.createObjectURL(file)
  }
}

const handleThumbnailSelect = (e) => {
  const file = e.target.files[0]
  if (file) {
    thumbnailFile.value = file
    thumbnailPreview.value = URL.createObjectURL(file)
  }
}

const handleUpload = () => {
  errors.value.title = !form.value.title
  errors.value.quality = !form.value.quality

  if (errors.value.title || errors.value.quality || !videoFile.value || !thumbnailFile.value) {
    return
  }

  isSubmitting.value = true

  // Simulate upload delay
  setTimeout(() => {
    const newVideo = {
      id: Date.now(),
      title: form.value.title,
      description: form.value.description,
      quality: form.value.quality,
      publishDate: form.value.publishDate,
      videoUrl: URL.createObjectURL(videoFile.value),
      thumbnailUrl: URL.createObjectURL(thumbnailFile.value),
      uploadDate: new Date().toISOString()
    }

    let videos = JSON.parse(localStorage.getItem('videos') || '[]')
    videos.unshift(newVideo)
    localStorage.setItem('videos', JSON.stringify(videos))

    showSuccess.value = true
    isSubmitting.value = false
  }, 800)
}

const closeSuccess = () => {
  showSuccess.value = false
  router.push('/videos')
}

const goBack = () => router.push('/videos')
</script>

<style scoped>
.upload-page { background: #f8f9fa; min-height: 100vh; }
header { background: white; padding: 1rem 5%; display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 2.4rem; font-weight: bold; color: #e6002e; }

h1 { text-align: center; margin: 30px 0 25px; color: #222; }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; max-width: 1100px; margin: 0 auto; padding: 0 5%; }

.form-group { margin-bottom: 20px; }
.form-group label { display: block; margin-bottom: 6px; font-weight: 500; color: #333; }

.form-group input, .form-group select, .form-group textarea {
  width: 100%; padding: 12px 14px; border: 1px solid #ccc; border-radius: 6px;
}

.error { border: 2px solid #e6002e !important; }
.error-msg { color: #e6002e; margin-top: 4px; font-size: 0.9rem; }

.upload-area {
  border: 2px dashed #aaa; border-radius: 12px; height: 260px;
  display: flex; align-items: center; justify-content: center; cursor: pointer; background: white; overflow: hidden;
}

.upload-area:hover { border-color: #e6002e; }

.preview-box video, .thumb-box img { width: 100%; height: 100%; object-fit: cover; }

.upload-btn {
  display: block; margin: 40px auto 0; padding: 16px 80px;
  background: #e6002e; color: white; border: none; border-radius: 8px;
  font-size: 1.3rem; font-weight: bold; cursor: pointer; transition: all 0.3s;
}

.upload-btn:hover {
  background: white; color: #e6002e; border: 2px solid #e6002e;
}

.upload-btn.uploading {
  background: #666; cursor: not-allowed;
}

.success-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 2000;
}

.success-box {
  background: white; padding: 40px 60px; border-radius: 16px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.success-icon { font-size: 70px; margin-bottom: 15px; color: #00c853; }
.success-btn { margin-top: 20px; padding: 12px 40px; background: #00c853; color: white; border: none; border-radius: 8px; font-size: 1.1rem; cursor: pointer; }
</style>