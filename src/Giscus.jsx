import { useEffect, useRef } from 'react'

/**
 * Giscus 위젯 (https://giscus.app)
 * 저장소 Settings → Features 에서 Discussions 켠 뒤,
 * https://giscus.app 에서 repo 연결 후 아래 설정값을 교체하세요.
 */
const GISCUS_CONFIG = {
  repo: '', // e.g. 'your-username/모청'
  repoId: '',
  category: 'Announcements',
  categoryId: '',
  mapping: 'pathname',
  reactionsEnabled: 1,
  emitMetadata: 0,
  inputPosition: 'bottom',
  theme: 'light',
  lang: 'ko',
}

const scriptSrc = 'https://giscus.app/client.js'

export function Giscus() {
  const containerRef = useRef(null)
  const loadedRef = useRef(false)

  useEffect(() => {
    if (!GISCUS_CONFIG.repo || !GISCUS_CONFIG.repoId) {
      if (containerRef.current) {
        containerRef.current.innerHTML =
          '<p style="font-size:0.875rem;color:var(--color-text-muted);">축하 메시지는 Giscus 설정 후 표시됩니다. README의 Giscus 설정을 참고하세요.</p>'
      }
      return
    }
    if (loadedRef.current) return
    loadedRef.current = true

    const script = document.createElement('script')
    script.src = scriptSrc
    script.setAttribute('data-repo', GISCUS_CONFIG.repo)
    script.setAttribute('data-repo-id', GISCUS_CONFIG.repoId)
    script.setAttribute('data-category', GISCUS_CONFIG.category)
    script.setAttribute('data-category-id', GISCUS_CONFIG.categoryId)
    script.setAttribute('data-mapping', GISCUS_CONFIG.mapping)
    script.setAttribute('data-reactions-enabled', String(GISCUS_CONFIG.reactionsEnabled))
    script.setAttribute('data-emit-metadata', String(GISCUS_CONFIG.emitMetadata))
    script.setAttribute('data-input-position', GISCUS_CONFIG.inputPosition)
    script.setAttribute('data-theme', GISCUS_CONFIG.theme)
    script.setAttribute('data-lang', GISCUS_CONFIG.lang)
    script.setAttribute('crossorigin', 'anonymous')
    script.async = true

    if (containerRef.current) {
      containerRef.current.appendChild(script)
    }
  }, [])

  return <div ref={containerRef} className="giscus-wrap" />
}
