<script setup>
import AdminManager from '../../components/AdminManager.vue'
import { createNovel, deleteNovel, getNovels, updateNovel } from '../../api/novels'

const fields = [
  { key: 'title', label: '标题', placeholder: '输入小说标题' },
  { key: 'author', label: '作者', placeholder: '输入作者名' },
  { key: 'description', label: '简介', type: 'textarea', placeholder: '输入小说简介' },
  { key: 'downloadUrl', label: '下载链接', placeholder: 'https://...' },
  { key: 'coverImage', label: '封面图', placeholder: 'https://...', table: false }
]
</script>

<template>
  <AdminManager
    title="小说管理"
    description="维护小说基础资料，并为后续章节阅读接口预留入口。"
    :fields="fields"
    :load-items="getNovels"
    :create-item="createNovel"
    :update-item="updateNovel"
    :delete-item="deleteNovel"
  />
</template>