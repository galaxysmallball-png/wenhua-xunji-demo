const byId = id => document.getElementById(id);
const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;",
})[character]);
const normalize = value => String(value ?? "").normalize("NFKC").toLowerCase()
  .replace(/[蚕绵织锦茶丝纺绫蛮书滇铜器艺黔]/g, character =>
    ({"蚕":"蠶","绵":"綿","织":"織","锦":"錦","丝":"絲","纺":"紡","绫":"綾","蛮":"蠻","书":"書","铜":"銅","艺":"藝"})[character] ?? character);
const link = (url,label) => {
  if (!/^https:\/\//i.test(url ?? "")) return escape(label);
  return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
};
const image = asset => `<img src="./images/${encodeURIComponent(asset.id)}.webp" alt="${escape(asset.title)}" width="200" height="136" loading="lazy">`;
const archive = byId("archive");

function showAsset(asset) {
  const excerpts = asset.reconstruction?.excerpts ?? [];
  const citations = asset.reconstruction?.sourceExcerpts ?? [];
  byId("dossier").innerHTML = `
    <h2>${escape(asset.title)}</h2>
    <p class="source">${escape([asset.region,asset.period,asset.modelType].filter(Boolean).join(" · "))}</p>
    ${image(asset).replace("<img","<img class=\"archive-image\"")}
    <p>${escape(asset.morphology)}</p>
    <h3>数字建模推定</h3>
    <p>${escape(asset.assumptions)}</p>
    ${excerpts.length ? "<h3>文献原文</h3>" : ""}
    ${excerpts.map(text=>`<blockquote lang="zh-Hant">${escape(text)}</blockquote>`).join("")}
    ${excerpts.length ? link(asset.sources[0]?.url,asset.sources[0]?.title) : ""}
    ${citations.map(({sourceIndex,text}) => `<blockquote lang="zh-Hant">${escape(text)}</blockquote>${link(asset.sources[sourceIndex]?.url,asset.sources[sourceIndex]?.title)}`).join("")}
    <h3>来源</h3>
    <ul class="archive-sources">${asset.sources.map(source=>`<li>${link(source.url,source.title)} <small>${escape(source.institution)}</small></li>`).join("")}</ul>`;
  if (!archive.open) archive.showModal();
}

function renderBooks(documents,query) {
  const words = normalize(query).trim().split(/[\s,，、]+/).filter(Boolean);
  const results = documents.flatMap(book => {
    const title = [book.title,book.volume,book.author,book.category].map(normalize).join(" ");
    const chunks = book.chunks.filter(chunk=>words.every(word=>title.includes(word)||normalize(chunk.text).includes(word)));
    return chunks.length ? [{...book,chunks}] : [];
  });
  byId("result").textContent = `${results.length} 部 · ${results.reduce((sum,book)=>sum+book.chunks.length,0)} 段原文`;
  byId("catalog").innerHTML = results.map(book=>`
    <details ${words.length ? "open" : ""}><summary>《${escape(book.title)}》${escape(book.volume)}<small>${escape(book.category)}</small></summary>
      <div class="document-body">
        <p class="source">${escape([book.dynasty,book.author,book.edition].filter(Boolean).join(" · "))}</p>
        ${book.chunks.map(chunk=>`<blockquote lang="zh-Hant">${escape(chunk.text)}</blockquote><small class="source">${escape(chunk.locator)}</small>`).join("")}
        <p class="source">${escape(book.attribution)} · ${link(book.url,"核查原文")} · ${link(book.licenseUrl,book.license)}</p>
      </div>
    </details>`).join("") || "<p>没有找到匹配的古籍片段。</p>";
}

try {
  const response = await fetch("./catalog.json");
  if (!response.ok) throw new Error("Catalog unavailable");
  const {documents,assets:records} = await response.json();
  const assets = records.toReversed();
  byId("gallery").innerHTML = assets.map(asset=>`
    <button type="button" class="exhibit" data-asset="${escape(asset.id)}">
      ${image(asset)}<span class="exhibit-copy"><strong>${escape(asset.title)}</strong><small>${escape(asset.category)} · ${escape(asset.region)}</small></span>
    </button>`).join("");
  byId("gallery").addEventListener("click",event=>{
    const card = event.target.closest("[data-asset]");
    if (card) showAsset(assets.find(asset=>asset.id===card.dataset.asset));
  });
  const query = byId("query");
  query.value = new URLSearchParams(location.search).get("q") ?? "";
  renderBooks(documents,query.value);
  byId("search").addEventListener("submit",event=>{
    event.preventDefault();
    renderBooks(documents,query.value);
    const url = new URL(location.href);
    if (query.value.trim()) url.searchParams.set("q",query.value.trim()); else url.searchParams.delete("q");
    url.hash = "books";
    history.replaceState(null,"",url);
    byId("books").scrollIntoView();
  });
} catch {
  byId("catalog").textContent = "古籍资源载入失败，请刷新页面重试。";
  byId("gallery").textContent = "文化展品载入失败，请刷新页面重试。";
}
