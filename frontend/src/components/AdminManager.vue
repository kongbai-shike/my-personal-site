<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { getErrorMessage } from '../api/request'
import BaseModal from './BaseModal.vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  fields: {
    type: Array,
    required: true
  },
  loadItems: {
    type: Function,
    required: true
  },
  createItem: {
    type: Function,
    required: true
  },
  updateItem: {
    type: Function,
    required: true
  },
  deleteItem: {
    type: Function,
    required: true
  }
})

const items = ref([])
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const modalVisible = ref(false)
const editingId = ref(null)

const form = reactive({})

const tableFields = computed(() => props.fields.filter((field) => field.table !== false))

function resetForm() {
  editingId.value = null

  props.fields.forEach((field) => {
    form[field.key] = field.defaultValue ?? ''
  })
}

function openCreate() {
  resetForm()
  modalVisible.value = true
}

function openEdit(item) {
  editingId.value = item.id

  props.fields.forEach((field) => {
    form[field.key] = item[field.key] ?? field.defaultValue ?? ''
  })

  modalVisible.value = true
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '-'
  }

  if (typeof value === 'string' && value.length > 80) {
    return `${value.slice(0, 80)}...`
  }

  return value
}

async function load() {
  loading.value = true
  error.value = ''

  try {
    items.value = await props.loadItems()
  } catch (err) {
    error.value = getErrorMessage(err, '数据加载失败')
  } finally {
    loading.value = false
  }
}

async function submit() {
  saving.value = true
  error.value = ''

  try {
    const payload = Object.fromEntries(props.fields.map((field) => [field.key, form[field.key]]))

    if (editingId.value) {
      await props.updateItem(editingId.value, payload)
    } else {
      await props.createItem(payload)
    }

    modalVisible.value = false
    await load()
  } catch (err) {
    error.value = getErrorMessage(err, '保存失败')
  } finally {
    saving.value = false
  }
}

async function remove(id) {
  if (!window.confirm('确认删除这条记录吗？')) {
    return
  }

  try {
    await props.deleteItem(id)
    await load()
  } catch (err) {
    error.value = getErrorMessage(err, '删除失败')
  }
}

onMounted(() => {
  resetForm()
  load()
})
</script>

<template>
  <section class="section-stack">
    <div class="page-header">
      <div>
        <h1 class="page-title">{{ title }}</h1>
        <p class="page-subtitle">{{ description }}</p>
      </div>
      <button type="button" class="pill-button" @click="openCreate">
        <i class="fa-solid fa-plus"></i>
        新增内容
      </button>
    </div>

    <div v-if="error" class="panel status-card">
      {{ error }}
    </div>

    <div v-if="loading" class="panel status-card">
      正在加载数据...
    </div>

    <div v-else class="panel table-shell">
      <table v-if="items.length" class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th v-for="field in tableFields" :key="field.key">{{ field.label }}</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.id }}</td>
            <td v-for="field in tableFields" :key="field.key">{{ formatValue(item[field.key]) }}</td>
            <td>
              <div class="actions-row">
                <button type="button" class="link-button" @click="openEdit(item)">编辑</button>
                <button type="button" class="link-button" @click="remove(item.id)">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else class="status-card">当前还没有内容</div>
    </div>

    <BaseModal
      v-if="modalVisible"
      :title="editingId ? `编辑${title}` : `新增${title}`"
      @close="modalVisible = false"
    >
      <form class="form-grid" @submit.prevent="submit">
        <div v-for="field in fields" :key="field.key" class="field">
          <label :for="field.key">{{ field.label }}</label>
          <textarea
            v-if="field.type === 'textarea'"
            :id="field.key"
            v-model="form[field.key]"
            :placeholder="field.placeholder || ''"
          ></textarea>
          <input
            v-else
            :id="field.key"
            v-model="form[field.key]"
            :type="field.type || 'text'"
            :placeholder="field.placeholder || ''"
          >
        </div>

        <div class="actions-row">
          <button type="submit" class="pill-button" :disabled="saving">
            {{ saving ? '保存中...' : '保存' }}
          </button>
          <button type="button" class="pill-button secondary" @click="modalVisible = false">取消</button>
        </div>
      </form>
    </BaseModal>
  </section>
</template>