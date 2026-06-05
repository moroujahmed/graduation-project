<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="modal-content">
      <h2>{{ video.title }}</h2>
      <video :src="video.videoUrl" controls autoplay style="width:100%; max-height:70vh;"></video>
      <button @click="$emit('close')" style="margin-top:15px;">Close</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ video: Object })
defineEmits(['close'])
</script>