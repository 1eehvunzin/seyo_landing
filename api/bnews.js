// /news 앱용 빙 뉴스 검색 RSS 중계. 브라우저에서 바로 부르면 CORS에 막혀서 여기서 대신 받아요.
// 브라우저 헤더를 넘기면 빙이 RSS 대신 웹페이지를 줘서, 단순한 요청으로 보내요.
module.exports = async (req, res) => {
  const qs = new URLSearchParams(req.query).toString()
  try {
    const r = await fetch(`https://www.bing.com/news/search?${qs}`, { headers: { 'User-Agent': 'curl/8.0', Accept: '*/*' } })
    res.status(r.status)
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800')
    res.send(await r.text())
  } catch {
    res.status(502).send('')
  }
}
