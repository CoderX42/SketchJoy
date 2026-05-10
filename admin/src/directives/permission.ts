import type { Directive } from 'vue'
import { usePermissionStore } from '@/stores/permission-store'

export const permission: Directive = {
  mounted(el: HTMLElement, binding: any) {
    const { value } = binding
    const permissionStore = usePermissionStore()
    const permissions = permissionStore.permissions || []

    if (value && !permissions.includes(value)) {
      el.remove()
    }
  },
}