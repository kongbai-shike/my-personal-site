<script setup>
import AdminManager from '../../components/AdminManager.vue'
import { createVideo, deleteVideo, getVideos, updateVideo } from '../../api/videos'

const fields = [
  { key: 'title', label: '标题', placeholder: '输入视频标题' },
  { key: 'author', label: '作者', placeholder: '输入作者名' },
  { key: 'duration', label: '时长', placeholder: '例如 12:30' },
  { key: 'bilibiliUrl', label: '视频链接', placeholder: 'https://www.bilibili.com/video/...' },
  { key: 'coverImage', label: '封面图', placeholder: 'https://...' }
]
</script>

<template>
  <AdminManager
    title="视频管理"
    description="维护视频列表。若需要自动解析，可在前台视频页使用 B 站链接抓取。"
    :fields="fields"
    :load-items="getVideos"
    :create-item="createVideo"
    :update-item="updateVideo"
    :delete-item="deleteVideo"
  />
</template>