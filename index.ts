/* eslint-disable @typescript-eslint/no-explicit-any */
export * from './types'
export * from './core/define-model'
export * from './components/crud/crud-edit'
export * from './components/crud/crud-list'
export * from './components/crud/crud-tabs'
export * from './components/crud/crud-layout'
export * from './components/crud/crud-list.page'
export * from './components/crud/crud-edit.page'
export * from './components/crud/crud-list.tab'
export * from './components/crud/crud-edit.tab'
export { CrudProvider } from './context/crud-context'
export type CrudController = (props: any) => React.ReactNode
