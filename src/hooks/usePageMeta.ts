import { useEffect } from 'react'
import { companyData } from '../data/company'

const defaultTitle = 'boxtobox · Photobox self-service untuk cafe dan acara'
const defaultDescription = companyData.meta.description

export function usePageMeta({
  title = defaultTitle,
  description = defaultDescription,
}: {
  title?: string
  description?: string
} = {}) {
  useEffect(() => {
    document.title = title

    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [title, description])
}
