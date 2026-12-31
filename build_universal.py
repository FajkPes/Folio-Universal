from pathlib import Path
import base64, re, gzip, html, subprocess

root = Path(__file__).parent
VERSION = '1.0.0'
source = (root / 'Folio_fullscreen_v3.html').read_text(encoding='utf-8')

def rep(old, new, count=1):
    global source
    found = source.count(old)
    assert found >= count, f'Expected at least {count} match(es) for {old!r}, got {found}'
    source = source.replace(old, new, count)

# Keep original Folio_fullscreen_v3.html untouched on disk and patch the built output cleanly.
rep('function render(){', 'function renderBase(){')
rep('</style>', '\n' + (root / 'universal.css').read_text(encoding='utf-8') + '\n</style>')
rep('<html lang="cs">', '<html lang="en">')
rep('<meta name="color-scheme" content="light dark">', f'<meta name="color-scheme" content="light dark"><meta name="version" content="{VERSION}">')
rep('Folio — Markdown čtečka', 'Folio Universal — Document Reader')
rep('aria-label="Otevřít obsah"', 'aria-label="Open table of contents" data-i18n-aria="openTocAria"')
rep('<span class="tag">Markdown reader</span>', '<span class="tag" data-i18n="tagline">Universal reader</span>')
rep('<div class="filename" id="filename">Průvodce čtečkou</div>', '<div class="filename" id="filename">Reader Guide</div>')
rep('aria-label="Režim zobrazení"', 'aria-label="Display mode" data-i18n-aria="modeAria"')
rep('<option value="auto">Automaticky</option>', '<option value="auto" data-i18n="modeAuto">Auto</option>')
rep('<option value="wide">Na šířku · PC</option>', '<option value="wide" data-i18n="modeWide">Wide · PC</option>')
rep(
    '<button id="theme" aria-label="Přepnout světlý a tmavý vzhled">◐</button>',
    '<button id="libraryBtn" title="Recent documents" aria-label="Document library" data-i18n-title="libraryTitleAttr" data-i18n-aria="libraryAria">▤</button>'
    '<button id="theme" aria-label="Toggle light and dark theme" data-i18n-aria="themeAria">◐</button>'
    '<button id="langBtn" class="lang-toggle" type="button" title="Switch language (EN / CS)" aria-label="Switch language" data-i18n-title="langTitle" data-i18n-aria="langAria"><span class="lang-opt active" data-lang-pick="en">EN</span><span class="lang-sep">/</span><span class="lang-opt" data-lang-pick="cs">CS</span></button>'
)
rep('<button id="helpBtn" aria-label="Nápověda">?</button>', '<button id="helpBtn" aria-label="Help" data-i18n-aria="helpAria">?</button>')
rep('<span class="open-label">Otevřít .md</span><span class="mobile-label">Otevřít</span>', '<span class="open-label" data-i18n="openFile">Open file</span><span class="mobile-label" data-i18n="openShort">Open</span>')
rep('accept=".md,.markdown,.mdown,.txt,text/markdown,text/plain"', 'accept=".md,.markdown,.mdown,.txt,.pdf,.doc,.docx,.ini,.json,.log,.csv,.yaml,.yml,.xml,.html,.htm,.css,.js,.ts"')
rep('<p class="section-label">TVŮJ DOKUMENT</p>', '<p class="section-label" data-i18n="yourDoc">YOUR DOCUMENT</p>')
rep('<button data-tab="toc" class="active">Obsah</button>', '<button data-tab="toc" class="active" data-i18n="tabToc">Contents</button>')
rep('<button data-tab="links">Odkazy</button>', '<button data-tab="links" data-i18n="tabLinks">Links</button>')
rep('<button data-tab="search">Hledat</button>', '<button data-tab="search" data-i18n="tabSearch">Search</button>')
rep('placeholder="Filtrovat kapitoly…" aria-label="Filtrovat nebo hledat v dokumentu"', 'placeholder="Filter chapters…" aria-label="Filter or search in document" data-i18n-aria="queryAria"')
rep('<div id="navInfo">Načítání…</div>', '<div id="navInfo" data-i18n="loading">Loading…</div>')
rep('aria-label="Navigace dokumentem"', 'aria-label="Document navigation" data-i18n-aria="navAria"')
rep('<span>Lokálně. Bez účtu.</span><button id="sample">Nápověda</button>', f'<span><span data-i18n="localNoAccount">Local. No account.</span> · <span class="folio-ver">v{VERSION}</span></span><button id="sample" data-i18n="help">Help</button>')
rep('<span id="crumb">Začínáme</span>', '<span id="crumb" data-i18n="gettingStarted">Getting started</span>')
rep('<label for="fontSize" title="Velikost textu">Aa</label>', '<label for="fontSize" title="Text size" data-i18n-title="fontSizeLabel">Aa</label>')
rep('aria-label="Velikost textu"', 'aria-label="Text size" data-i18n-aria="fontSizeLabel"')
rep('<label for="globalTone" class="global-label" title="Globální tmavost">◐</label>', '<label for="globalTone" class="global-label" title="Global darkness" data-i18n-title="globalToneLabel">◐</label>')
rep('aria-label="Globální tmavost"', 'aria-label="Global darkness" data-i18n-aria="globalToneLabel"')
rep('<output id="globalValue" for="globalTone">50 %</output>', '<output id="globalValue" for="globalTone">50%</output>')
rep('<button id="settingsBtn" title="Vzhled a sbalování sekcí" aria-label="Nastavení">⚙</button>', '<button id="settingsBtn" title="Reading and navigation settings" aria-label="Settings" data-i18n-title="settingsTitleAttr" data-i18n-aria="settingsAria">⚙</button>')
rep('<button id="readFullscreen" title="Čtení na celou obrazovku" aria-label="Čtení na celou obrazovku">⛶</button>', '<button id="readFullscreen" title="Fullscreen reading" aria-label="Fullscreen reading" data-i18n-title="fullscreenLabel" data-i18n-aria="fullscreenLabel">⛶</button>')
rep('<button id="top" title="Na začátek">↑</button>', '<button id="top" title="Back to top" aria-label="Back to top" data-i18n-title="topLabel" data-i18n-aria="topLabel">↑</button>')
rep('aria-label="Markdown dokument"', 'aria-label="Document" data-i18n-aria="docAria"')
rep('<span id="stats">Připraveno</span>', '<span id="stats" data-i18n="ready">Ready</span>')
rep('<span id="lastReadLabel"></span>', '<button id="lastReadLabel" title="Jump to saved position" data-i18n-title="lastReadJump"></button>')
rep('<span id="position">0 %</span>', '<span id="position">0%</span>')
rep('<button id="exitFullscreen" aria-label="Ukončit čtení na celou obrazovku" title="Ukončit celou obrazovku">×</button>', '<button id="exitFullscreen" aria-label="Exit fullscreen reading" title="Exit fullscreen" data-i18n-aria="exitFsAria" data-i18n-title="exitFsTitle">×</button>')
rep('<div id="timeline" aria-label="Průběh čtení"><div id="progress"></div>', '<div id="timeline" aria-label="Reading progress" data-i18n-aria="timelineAria"><div id="progress"></div><canvas id="chapterTicks" aria-hidden="true"></canvas><span id="timelineBadge">0%</span>')
rep('<div>Načítám dokument…</div>', '<div data-i18n="busyDoc">Loading document…</div>')

# Settings dialog with data-i18n hooks (all IDs preserved identically).
settings_start = source.index('<dialog id="settings"')
settings_end = source.index('</dialog>', settings_start) + len('</dialog>')
settings_html = (
    '<dialog id="settings" aria-labelledby="settingsTitle">'
    '<button id="closeSettings" class="close" data-i18n="close">Close</button>'
    '<h2 id="settingsTitle" data-i18n="settingsTitle">Appearance and layout</h2>'
    '<h3 data-i18n="readingColors">Reading colors</h3>'
    '<div class="setting-row"><label for="tone" data-i18n="toneLabel">Background darkness</label><input id="tone" type="range" min="0" max="100" value="70"><output id="toneValue" for="tone"></output></div>'
    '<div class="setting-row"><label for="linkTone" data-i18n="linkToneLabel">Darker link blue</label><input id="linkTone" type="range" min="0" max="100" value="70"><output id="linkValue" for="linkTone"></output></div>'
    '<p class="hint" data-i18n="colorsHint"></p>'
    '<h3 data-i18n="sectionNav">Section navigation</h3>'
    '<p><label><input id="railReturn" type="checkbox" checked> <span data-i18n="railReturnLabel"></span></label></p>'
    '<p class="hint" data-i18n="railReturnHint"></p>'
    '<h3 data-i18n="foldingTitle">Folding by headings</h3>'
    '<p><label><input id="foldEnabled" type="checkbox" checked> <span data-i18n="foldEnabledLabel"></span></label></p>'
    '<label for="foldRules" data-i18n="foldRulesLabel"></label>'
    '<textarea id="foldRules" spellcheck="false" data-i18n-placeholder="foldRulesPlaceholder"></textarea>'
    '<div class="setting-row"><label for="foldMatch" data-i18n="foldMatchLabel"></label><select id="foldMatch"><option value="contains" data-i18n="foldContains"></option><option value="exact" data-i18n="foldExact"></option></select></div>'
    '<p class="hint" data-i18n="foldHint"></p>'
    '<p id="ruleCount" class="hint" role="status"></p>'
    '<div class="actions"><button id="applyRules" class="primary" data-i18n="applyRules"></button><button id="expandAll" data-i18n="expandAll"></button><button id="collapseAll" data-i18n="collapseAll"></button></div>'
    '<p class="hint" data-i18n="settingsFootHint"></p>'
    '</dialog>'
)
source = source[:settings_start] + settings_html + source[settings_end:]

# Help dialog body is rendered from i18n.js (single source of truth for EN/CS help text).
rep('<button class="close" id="closeHelp">Zavřít</button>', '<button class="close" id="closeHelp" data-i18n="close">Close</button>')
help_start = source.index('<h2>Čtení bez zbytečností.</h2>')
help_end = source.index('<details><summary>Licence</summary>', help_start)
source = source[:help_start] + '<div id="helpBody" data-i18n-html="helpHtml"></div>\n' + source[help_end:]

license_text = '\n\n'.join(p.read_text(encoding='utf-8', errors='replace') for p in [
    root / 'vendor/MAMMOTH-LICENSE',
    root / 'vendor/PDFJS-LICENSE',
    root / 'build-tools/node_modules/word-extractor/LICENSE',
    root / 'vendor/DEPENDENCY-LICENSES',
])
rep(
    '<details><summary>Licence</summary>',
    '<details><summary data-i18n="convLicenses">DOC, DOCX, and PDF converter licenses</summary>'
    '<pre style="white-space:pre-wrap;font-size:11px">' + html.escape(license_text) + '</pre></details>'
    '<details><summary data-i18n="licenses">Licenses</summary>'
)

dialogs = (
    '<dialog id="library" aria-labelledby="libraryTitle">'
    '<button class="close" id="closeLibrary" data-i18n="close">Close</button>'
    '<h2 id="libraryTitle" data-i18n="libraryTitle">Your Library</h2>'
    '<p class="library-intro" data-i18n="libraryIntro"></p>'
    '<div class="library-actions">'
    '<button id="libraryOpen" class="primary" data-i18n="openFile">Open file</button>'
    '<button id="backupExport" data-i18n="backupExport"></button>'
    '<button id="backupImport" data-i18n="backupImport"></button>'
    '<button id="persistStorage" data-i18n="persistStorage"></button>'
    '</div>'
    '<p id="storageStatus" role="status"></p>'
    '<div id="libraryList"></div>'
    '<p class="library-intro" style="font-size:12px" data-i18n="libraryFoot"></p>'
    '<input id="backupFile" type="file" accept=".json" hidden></dialog>\n'
    '<dialog id="pdfPassword"><form method="dialog">'
    '<h2 data-i18n="pdfPassTitle">PDF password</h2>'
    '<p id="passwordInfo"></p>'
    '<input id="passwordValue" type="password" autocomplete="off" aria-label="PDF password" data-i18n-aria="pdfPassTitle">'
    '<button value="cancel" data-i18n="cancel">Cancel</button>'
    '<button value="open" class="primary" data-i18n="open">Open</button>'
    '</form></dialog>'
)
libraries = [
    ('mammoth-source', 'mammoth.browser.js'),
    ('doc-source', 'doc.browser.js'),
    ('pdf-source', 'pdf.mjs'),
    ('pdf-worker-source', 'pdf.worker.mjs'),
]
for id, filename in libraries:
    library_source = (root / 'vendor' / (filename + '.min')).read_text(encoding='utf-8').replace('</script', '<\\/script')
    dialogs += '\n<script id="' + id + '" type="text/plain" data-raw="true">' + library_source + '</script>\n'
rep('<script id="worker-source"', dialogs + '\n<script id="worker-source"')

# Inject i18n.js before any inline app JS runs so tr(), pct(), and FOLIO_VERSION are always ready.
i18n_src = (root / 'i18n.js').read_text(encoding='utf-8')
rep("<script>\n'use strict';", "<script>\n'use strict';\n" + i18n_src + "\n")

# Route inline UI strings in the base Folio script through tr() (single source of truth).
rep("notify('Prohlížeč nepovolil uložení nastavení. Povol pro tuto stránku místní úložiště.');", "notify(tr('storageBlocked'));")
rep("back.title='Na začátek sekce: '+g.title;", "back.title=tr('railBack',g.title);")
rep("icon.textContent=g.open?'− Sbalit':'+ Rozbalit';", "icon.textContent=g.open?tr('foldClose'):tr('foldOpen');")
rep("more.textContent='+ '+(g.children.length-8)+' dalších témat · rozbalit';", "more.textContent=tr('foldMore',g.children.length-8);")
rep("$('globalTone').title='Globální tmavost: '+globalTone+' % (50 % = bez úpravy)';$('globalValue').textContent=globalTone+' %';$('toneValue').textContent=tone+' %';$('linkValue').textContent=linkTone+' %';", "$('globalTone').title=tr('globalToneTip',globalTone);$('globalValue').textContent=pct(globalTone);$('toneValue').textContent=pct(tone);$('linkValue').textContent=pct(linkTone);")
rep("$('ruleCount').textContent=matches.length+' odpovídajících sekcí v tomto dokumentu';", "$('ruleCount').textContent=tr('ruleCount',matches.length);")
rep("notify(foldGroups.length+' sekcí připraveno ke sbalování.');", "notify(tr('rulesReady',foldGroups.length));")
rep("el.title='Relativní nebo nepodporovaný odkaz: '+href;", "el.title=tr('relLink')+href;")
rep("el.alt=el.alt||'Obrázek: vyžaduje absolutní URL';", "el.alt=el.alt||tr('imgAbs');")
rep("$('navInfo').textContent=tab==='search'&&!q?'Hledej v celém dokumentu':`${navItems.length} ${tab==='toc'?'kapitol':tab==='links'?'odkazů':'nalezených bloků'}`;", "$('navInfo').textContent=tab==='search'&&!q?tr('searchEmpty'):tab==='toc'?tr('navToc',navItems.length):tab==='links'?tr('navLinks',navItems.length):tr('navSearch',navItems.length);")
rep("$('crumb').textContent=heading?.title||'Začátek dokumentu';", "$('crumb').textContent=heading?.title||tr('docStart');")
rep("$('query').placeholder=tab==='search'?'Hledat v celém textu…':tab==='links'?'Filtrovat odkazy…':'Filtrovat kapitoly…';", "$('query').placeholder=queryPlaceholder();", count=2)

pos = source.index("load(demo+'\\n## Vybraná díla")
end = source.index('\n</script>', pos)
universal = (root / 'universal.js').read_text(encoding='utf-8')
source = (
    source[:pos]
    + universal
    + '\n' + (root / 'navigation.js').read_text(encoding='utf-8')
    + '\n' + (root / 'reader-options.js').read_text(encoding='utf-8')
    + '\napplyLanguage();\nloadGuide().catch(e=>notify(e.message));\n'
    + source[end:]
)

(root / 'Folio_Universal.debug.html').write_text(source, encoding='utf-8')

# Validate and compact only executable app JS; keep readable sources separately.
def compact_script(match):
    result = subprocess.run(
        ['node', str(root / 'build-tools/pack-main.cjs')],
        input=match.group(1),
        text=True,
        encoding='utf-8',
        capture_output=True,
        check=True,
    )
    return '<script>' + result.stdout.replace('</script', '<\\/script') + '</script>'

source = re.sub(r'<script>([\s\S]*?)</script>', compact_script, source)
payload = base64.b64encode(gzip.compress(source.encode(), compresslevel=9, mtime=0)).decode()
packed = (
    f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    f'<meta name="version" content="{VERSION}"><title>Folio Universal</title>'
    '<body style="font-family:system-ui;background:#10151e;color:#e2e8f0;padding:24px"><p id="boot">Opening Folio…</p><script>'
    '(async()=>{let cs=false;try{cs=localStorage.getItem("folio_language")==="cs";}catch{}'
    'const boot=document.getElementById("boot");if(cs)boot.textContent="Otevírám Folio…";'
    'try{if(!globalThis.DecompressionStream)throw Error(cs?"Tato verze potřebuje novější prohlížeč s podporou DecompressionStream.":"This version requires a newer browser with DecompressionStream support.");'
    'const bytes=Uint8Array.from(atob(' + repr(payload) + '),c=>c.charCodeAt(0));'
    'const html=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();'
    'document.open();document.write(html);document.close();}'
    'catch(e){boot.textContent=(cs?"Folio nelze spustit: ":"Could not launch Folio: ")+e.message;}})();</script></body></html>'
)
(root / 'Folio_Universal.html').write_text(packed, encoding='utf-8')
size = (root / 'Folio_Universal.html').stat().st_size
assert size < 1_000_000, f'Portable HTML exceeds the 1 MB requirement ({size} bytes)'
print(f'Built Folio_Universal.html v{VERSION}:', size, 'bytes')
