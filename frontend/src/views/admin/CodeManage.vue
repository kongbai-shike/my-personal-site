<script setup>
import AdminManager from '../../components/AdminManager.vue'
import {
  createCodeProject,
  deleteCodeProject,
  getCodeProjects,
  updateCodeProject
} from '../../api/code'

const fields = [
  { key: 'name', label: '项目名称', placeholder: '输入项目名称' },
  { key: 'language', label: '编程语言', placeholder: '例如 TypeScript' },
  { key: 'description', label: '描述', type: 'textarea', placeholder: '项目简介' },
  { key: 'githubUrl', label: 'GitHub 链接', placeholder: 'https://github.com/...' },
  { key: 'vercelUrl', label: '在线地址', placeholder: 'https://...' },
  { key: 'coverImage', label: '封面图', placeholder: 'https://...' }
]
</script>

<template>
  <AdminManager
    title="代码项目管理"
    description="对代码项目进行新增、编辑和删除，接口沿用原有 /api/code-projects。"
    :fields="fields"
    :load-items="getCodeProjects"
    :create-item="createCodeProject"
    :update-item="updateCodeProject"
    :delete-item="deleteCodeProject"
  />
</template>