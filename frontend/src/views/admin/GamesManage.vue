<script setup>
import AdminManager from '../../components/AdminManager.vue'
import { createGame, deleteGame, getGames, updateGame } from '../../api/games'

const fields = [
  { key: 'name', label: '游戏名称', placeholder: '输入游戏名称' },
  { key: 'description', label: '描述', type: 'textarea', placeholder: '游戏简介' },
  { key: 'gameUrl', label: '游戏链接', placeholder: 'https://...' },
  { key: 'coverImage', label: '封面图', placeholder: 'https://...', table: false }
]
</script>

<template>
  <AdminManager
    title="游戏管理"
    description="维护游戏条目和外部试玩地址。"
    :fields="fields"
    :load-items="getGames"
    :create-item="createGame"
    :update-item="updateGame"
    :delete-item="deleteGame"
  />
</template>