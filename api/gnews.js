// /news 앱용 구글 뉴스 검색 RSS 중계 (빙이 안 될 때 쓰는 예비)
module.exports = async (req, res) => {
  const qs = new URLSearchParams(req.query).toString()
  try {
    const r = await fetch(`https://news.google.com/rss/search?${qs}`)
    res.status(r.status)
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800')
    res.send(await r.text())
  } catch {
    res.status(502).send('')
  }
}
