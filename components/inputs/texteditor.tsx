import { FormControl } from '@/components/ui/form'
import { ControllerRenderProps } from 'react-hook-form'
import { FieldTextEditor } from '../../types'
import { useQuill } from 'react-quilljs'
import Quill from 'quill'
import 'quill/dist/quill.snow.css'
import { useEffect } from 'react'
import { useCrudForm } from '../crud/crud-form.context'
import QuillResizeImage from 'quill-resize-image'
import { useUploadFile } from '../../hooks/use-upload-file'
import Environment from '@/config/env'
import Toolbar from 'quill/modules/toolbar'
import { handleApiError } from '../../helpers/api-error-handler'
import { useToast } from '@/hooks/use-toast'
import BaseImage from 'quill/formats/image'
import BaseVideo from 'quill/formats/video'

class ImageWithStyle extends BaseImage {
   static override formats(domNode: Element): Record<string, string | null> {
      const formats = super.formats(domNode)
      if (
         domNode instanceof HTMLImageElement &&
         domNode.hasAttribute('style')
      ) {
         return { ...formats, style: domNode.getAttribute('style') }
      }
      return formats
   }

   override format(name: string, value: string) {
      if (name === 'style') {
         if (value) {
            this.domNode.setAttribute('style', value)
         } else {
            this.domNode.removeAttribute('style')
         }
         return
      }
      super.format(name, value)
   }
}

class VideoWithStyle extends BaseVideo {
   static override formats(domNode: Element): Record<string, string | null> {
      const formats = super.formats(domNode)
      if (
         domNode instanceof HTMLIFrameElement &&
         domNode.hasAttribute('style')
      ) {
         return { ...formats, style: domNode.getAttribute('style') }
      }
      return formats
   }

   override format(name: string, value: string) {
      if (name === 'style') {
         if (value) {
            this.domNode.setAttribute('style', value)
         } else {
            this.domNode.removeAttribute('style')
         }
         return
      }
      super.format(name, value)
   }
}

Quill.register(ImageWithStyle, true)
Quill.register(VideoWithStyle, true)
Quill.register('modules/resize', QuillResizeImage)

interface InputTextEditorProps {
   field: FieldTextEditor
   props: ControllerRenderProps<{ [x: string]: string | null }, string>
   name: string
   route: string
}

const InputTextEditor = ({
   field,
   props,
   name,
   route,
}: InputTextEditorProps) => {
   const config = field.config
   const { onChange, onBlur, value } = props
   const { language } = useCrudForm()
   const { isUploading, uploadFile } = useUploadFile(route)
   const { toast } = useToast()

   const { quill, quillRef } = useQuill({
      placeholder: config.placeholder,
      readOnly: config.disabled,
      modules: {
         toolbar: config.disabled
            ? null
            : [
                 ['bold', 'italic', 'underline', 'strike'],
                 [{ align: [] }],

                 [{ list: 'ordered' }, { list: 'bullet' }],
                 [{ indent: '-1' }, { indent: '+1' }],

                 [{ size: ['small', false, 'large', 'huge'] }],
                 [{ header: [1, 2, 3, 4, 5, 6, false] }],
                 ['link', 'image', 'video'],
                 [{ color: [] }, { background: [] }],
              ],
         resize: {
            locale: {},
         },
         clipboard: {
            matchVisual: false,
         },
      },
   })

   function normalizeEditorContent(content: string) {
      return content === '<p><br></p>' ? '' : content
   }

   const getDisplayValue = () => {
      if (config.inputType != 'multilanguage') {
         return value ?? ''
      }

      try {
         const parsed = JSON.parse(value ?? '{}')
         return parsed[language] || ''
      } catch (e) {
         return ''
      }
   }

   useEffect(() => {
      if (!quill) return

      const displayValue = getDisplayValue()
      const normalizedEditorContent = normalizeEditorContent(
         quill.root.innerHTML
      )

      if (displayValue !== normalizedEditorContent) {
         quill.clipboard.dangerouslyPasteHTML(displayValue || '')
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [quill, value, language])

   useEffect(() => {
      if (!quill) return

      const handleTextChange = () => {
         const normalizedEditorContent = normalizeEditorContent(
            quill.root.innerHTML
         )
         const newContent =
            normalizedEditorContent === '' ? null : normalizedEditorContent

         if (config.inputType !== 'multilanguage') {
            return onChange(newContent)
         }

         let translations: Record<string, string | null> = {}
         try {
            if (value) {
               translations = JSON.parse(value)
            }
         } catch (error) {
            if (value) {
               translations = { [language]: value }
            }
         }

         const newTranslations: Record<string, string | null> = {
            ...translations,
            [language]: newContent,
         }

         onChange(JSON.stringify(newTranslations))
      }

      quill.on('text-change', handleTextChange)
      quill.root.addEventListener('blur', onBlur)

      return () => {
         quill.off('text-change', handleTextChange)
         quill.root.removeEventListener('blur', onBlur)
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [quill, onBlur, onChange, value, language])

   const handleUploadImage = async (file: File) => {
      if (!quill) return
      try {
         const { dismiss } = toast({
            title: 'Fazendo upload da imagem',
            description: `Aguarde um momento...`,
            variant: 'default',
            duration: 100000,
         })

         const response = await uploadFile(file)
         if (response) {
            const range = quill.getSelection(true)
            const position = range ? range.index : quill.getLength()
            quill.insertEmbed(
               position,
               'image',
               `${Environment.VITE_STORAGE_URL}/${route}/${response}`
            )
         }

         dismiss()
      } catch (error) {
         handleApiError(error)
      }
   }

   const setLocalImage = async () => {
      const input = document.createElement('input')
      input.setAttribute('type', 'file')
      input.setAttribute('accept', 'image/*')
      input.click()

      input.onchange = async () => {
         if (!input || !input.files || isUploading) return
         await handleUploadImage(input.files[0])
      }
   }

   useEffect(() => {
      if (!quill) return

      const toolbar = quill.getModule('toolbar') as Toolbar
      toolbar.addHandler('image', setLocalImage)
   }, [quill])

   return (
      <FormControl>
         <div data-testid={`form-input-${name}`}>
            <div
               className="max-h-[500px] min-h-[100px] resize-y overflow-auto"
               ref={quillRef}
            />
         </div>
      </FormControl>
   )
}

InputTextEditor.displayName = 'InputTextEditor'

export { InputTextEditor }
