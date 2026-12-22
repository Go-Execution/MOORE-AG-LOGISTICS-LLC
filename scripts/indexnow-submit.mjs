/**
 * Submits all indexable canonical URLs to IndexNow (Bing, Yandex, Naver).
 * Usage after deploying live site: npm run indexnow
 */
import { SITE_URL } from '../src/constants/seo.js'
import { getIndexableRoutes, canonicalUrl } from '../src/services/seo/index.js'

const INDEXNOW_KEY = '8f4c2a9d1e7b4c3a90f2e6b8d51c3a74'
const HOST = new URL(SITE_URL).host
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`
const URL_LIST = getIndexableRoutes().map((r) => canonicalUrl(r.path))

async function main() {
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  }

  console.log('Submitting URLs to IndexNow:', URL_LIST)
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  console.log(`IndexNow response: ${res.status} ${res.statusText}`)
  const text = await res.text()
  if (text) console.log(text)
  if (!res.ok) process.exitCode = 1
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
