// Folio Universal localization (EN default, switchable CS) and app version metadata.
const FOLIO_VERSION='1.0.0';window.FOLIO_VERSION=FOLIO_VERSION;
const I18N_KEY='folio_language';
const I18N={
 en:{
  tagline:'Universal reader',guideName:'Reader Guide',openTocAria:'Open table of contents',
  modeAria:'Display mode',modeAuto:'Auto',modeWide:'Wide · PC',
  libraryTitleAttr:'Recent documents',libraryAria:'Document library',
  themeAria:'Toggle light and dark theme',langTitle:'Switch language (EN / CS)',langAria:'Switch language',
  helpAria:'Help',openFile:'Open file',openShort:'Open',
  yourDoc:'YOUR DOCUMENT',tabToc:'Contents',tabLinks:'Links',tabSearch:'Search',
  queryAria:'Filter or search in document',qToc:'Filter chapters…',qLinks:'Filter links…',qSearch:'Search full text…',
  loading:'Loading…',navAria:'Document navigation',localNoAccount:'Local. No account.',help:'Help',
  gettingStarted:'Getting started',docStart:'Start of document',
  fontSizeLabel:'Text size',globalToneLabel:'Global darkness',
  globalToneTip:v=>`Global darkness: ${v}% (50% = neutral)`,
  settingsTitleAttr:'Reading and navigation settings',settingsAria:'Settings',
  fullscreenLabel:'Fullscreen reading',topLabel:'Back to top',docAria:'Document',
  ready:'Ready',lastReadJump:'Jump to saved position',exitFsAria:'Exit fullscreen reading',exitFsTitle:'Exit fullscreen',
  timelineAria:'Reading progress',busyDoc:'Loading document…',busyPdf:(n,t)=>`Loading PDF: ${n} / ${t}`,
  dropLabel:'Drop a document here',close:'Close',cancel:'Cancel',open:'Open',
  settingsTitle:'Appearance and layout',readingColors:'Reading colors',
  toneLabel:'Background darkness',linkToneLabel:'Darker link blue',
  colorsHint:'Colors update immediately. The global slider next to text size darkens both background and text without changing these two values. 50% is neutral. In dark mode, links stay lighter for readability.',
  sectionNav:'Section navigation',railReturnLabel:'Click the end of the line to jump back to section start',
  railReturnHint:'The hooked end of an expanded section line jumps back to its heading. Contents keep a single guide line under level-2 headings (##).',
  foldingTitle:'Folding by headings',foldEnabledLabel:'Collapse matching sections',
  foldRulesLabel:'One heading or topic per line',
  foldRulesPlaceholder:'Selected works – analysis and summaries\nEpic of Gilgamesh',
  foldMatchLabel:'Heading',foldContains:'Contains text',foldExact:'Exact match',
  foldHint:'Rules apply to every occurrence. A section ends before the next heading of the same or higher level (#, ##, ###…). Case and dash style are ignored. Subheadings stay on a compact card; click to expand.',
  applyRules:'Apply rules',expandAll:'Expand all',collapseAll:'Collapse all',
  settingsFootHint:'Expand / collapse all works with the currently applied rules. Appearance, rules, sidebar tab, and fold state are saved automatically. The yellow marker shows the saved position; opening a document resumes there. Storage belongs to this browser for this HTML page. Open the HTML from the same path to keep it. The original file is never modified, and the library can be backed up and restored across Folio versions.',
  timelineNumbersLabel:'Chapter numbers on timeline',timelineAbove:'Just above the thin bar',timelineInside:'Inside the timeline',
  optionsTitle:'Reading and navigation',
  collapseOnOpenLabel:'Collapse sections on open except the last read position',
  followChapterLabel:'Auto-scroll contents to follow current chapter',
  showLinksLabel:'Show Links tab',subNumbersLabel:'Subheading numbers',
  subKeep:'Keep',subRemove:'Hide number',subDash:'Replace with dash',
  hideSubLinesLabel:'Hide lines under subheadings',
  optionsHint:'Subheading adjustments affect display only, not the file or links. PDF pages keep their layout.',
  libraryTitle:'Your Library',libraryIntro:'Recent documents. Right where you left off.',
  backupExport:'Export library',backupImport:'Restore backup',persistStorage:'Protect storage',
  libraryFoot:'10 documents · 4 pinned. Storage belongs to this browser. Use export to back up or move to a new HTML version. Pinning does not prevent the browser from clearing data.',
  libraryEmpty:'Your recent documents will appear here.<br>Open your first file.',
  storageStatus:(n,p)=>`${n} / 10 documents · ${p} / 4 pinned`,
  storageUnavailable:m=>'Storage unavailable: '+m,
  pin:'Pin',unpin:'Unpin',removeLib:'Remove from library',removePrefix:'Remove ',
  maxPins:'You can pin at most 4 documents.',missingContent:'Saved file content is missing.',
  pdfPassTitle:'PDF password',pdfPassPrompt:'This PDF is password-protected.',pdfPassWrong:'Incorrect password. Please try again.',
  pdfOpenErr:m=>'Could not open PDF: '+m,pageN:n=>'Page '+n,pageOf:(n,t)=>`Page ${n} / ${t}`,
  pdfRendering:'Rendering page…',pdfTextCopy:'Page text · select and copy',
  pdfNoText:'This page has no text layer (OCR is not included)',
  pdfRenderErr:'Could not render this page. Text is available below.',
  convLicenses:'DOC, DOCX, and PDF converter licenses',licenses:'Licenses',
  storageBlocked:'The browser blocked saving settings. Allow local storage for this page.',
  railBack:t=>'Back to section start: '+t,foldClose:'− Collapse',foldOpen:'+ Expand',
  foldMore:n=>`+ ${n} more ${n===1?'topic':'topics'} · expand`,
  ruleCount:n=>`${n} matching ${n===1?'section':'sections'} in this document`,
  rulesReady:n=>`${n} ${n===1?'section':'sections'} ready to collapse.`,
  relLink:'Relative or unsupported link: ',imgAbs:'Image: requires an absolute URL',
  searchEmpty:'Search across the entire document',
  navToc:n=>`${n} ${n===1?'chapter':'chapters'}`,navLinks:n=>`${n} ${n===1?'link':'links'}`,
  navSearch:n=>`${n} matching ${n===1?'block':'blocks'}`,
  statsPages:n=>`${n} ${n===1?'page':'pages'}`,statsChapters:n=>`${n} ${n===1?'chapter':'chapters'}`,
  dbBlocked:'Storage is in use by another open version of Folio.',dbAborted:'Save aborted.',
  libFull:'Library is full.',libUpdated:'Saved version updated. Reading position reset to the top.',
  savePosErr:'Could not save reading position to the library.',
  savedPos:p=>`Saved position ${p}%`,savedShort:p=>`↩ Saved ${p}%`,
  tooLarge:'File exceeds the 200 MB limit for this reader.',
  docxNotice:'DOCX converted to reading style; some Word elements have no equivalent.',
  docNotice:'Legacy DOC: showing plain text without original formatting.',
  unsupportedFmt:'This format is not supported yet. Use MD, TXT, PDF, DOCX, or DOC.',
  win1250:'Text loaded using Windows-1250 encoding.',
  binaryFile:'File contains binary data and is not supported text.',
  libSaveErr:m=>'Document opened for reading, but could not be saved to the library: '+m,
  openErr:'Could not open file.',
  backupName:'Folio-library.json',backupErr:m=>'Backup failed: '+m,
  invalidBackup:'Invalid Folio backup file.',corruptBackup:'Corrupted backup entry.',
  noLibSpace:'Not enough space in the library. Remove some documents first.',
  restored:n=>`Restored ${n} ${n===1?'document':'documents'}. Existing names were kept.`,
  restoreErr:m=>'Restore failed: '+m,
  persistGranted:'Persistent storage granted by the browser.',
  persistDenied:'Persistent storage was not granted. Use library export as a backup too.',
  persistNA:'Persistent storage is not available here.',
  linkUnresolved:'Could not uniquely resolve link target.',
  timelineHint:' · click chapter marker',
  compGzip:(s,p)=>`Stored ${s} kB · saved ${p}%`,
  compDocx:s=>`Stored ${s} kB · DOCX is already ZIP-compressed`,
  compRaw:s=>`Stored ${s} kB · uncompressed`,
  compNA:'Stored copy size unavailable',
  helpHtml:`<h2>One space for your documents.</h2>
<p><b>Markdown</b> preserves headings, tables, lists, links, and safe HTML. <b>TXT and other text files</b> show literal text with spacing preserved. UTF-8 and UTF-16 BOM are detected automatically; older text falls back to Windows-1250.</p>
<p><b>DOCX</b> keeps semantic formatting, tables, and embedded images in a unified reading style. Page layout, floating objects, and some Word styles may differ. <b>Legacy DOC</b> extracts plain text without original formatting; protected or unusual files may not be supported.</p>
<p><b>PDF</b> renders page by page. Contents use PDF bookmarks or page numbers. Search uses the existing text layer; scanned pages can be viewed, but without OCR they are not searchable. Page text can be expanded and copied below each page. Some rare fonts or codecs may not be available offline.</p>
<p><b>Library ▤</b> stores up to 10 files. Up to 4 pinned documents are never auto-evicted; others are replaced least-recently-opened first. Same filename means same document: changed content replaces the stored copy and resets the position. Reading saves metadata only.</p>
<p><b>Browser storage is not a backup.</b> Private mode, clearing site data, or mobile previews may isolate or wipe storage. Open the same HTML file in the same browser. Use Export / Restore in the library to back up or move across versions, devices, and browsers. Pinning prevents app eviction, not browser deletion.</p>
<p><b>Mobile:</b> ☰ opens chapters and search. ⛶ hides toolbars; × or Escape returns to normal mode. Your browser must allow local HTML and JavaScript. System file previews may not work.</p>
<p><b>Timeline:</b> thin ticks mark main chapters. A lone top-level heading is treated as the document title and the next level as main chapters. Click to seek; the center badge shows progress. Folding recalculates chapter weights. The yellow marker shows your saved position.</p>
<p>Search (Ctrl+F) scans hidden and unrendered blocks too, displaying matching snippets and highlighting hits. Configure heading folding via ⚙. External Markdown images need internet access; documents themselves are never uploaded. File limit is 200 MB; practical limit depends on device memory.</p>
<p>Libraries used: <a href="https://github.com/markedjs/marked">Marked</a>, <a href="https://github.com/mwilliamson/mammoth.js">Mammoth</a>, <a href="https://mozilla.github.io/pdf.js/">PDF.js</a>, <a href="https://github.com/morungos/node-word-extractor">word-extractor</a>. · Folio Universal v${FOLIO_VERSION}</p>`,
  guideMd:`# Folio Universal\n\n## All your reading. In one place.\n\nOpen **Markdown, text, PDF, or Word**. The library **▤** remembers each document and picks up right where you left off.\n\n> Your documents stay in this browser. No account, no server uploads.\n\n## Fewer bars, more space\n\nOn mobile, open contents and search with **☰**. Use **⛶** for distraction-free reading. Adjust text size with **Aa**, and appearance or folding via **⚙**.\n\n### Clear chapters\n\nMain chapters stand out visually, while subheadings are indented with a guide line. Ticks along the bottom mark main chapter boundaries.\n\n### Full-document search\n\nUse the **Search** tab or **Ctrl+F**. Search scans every block, including sections currently off screen.\n\n## Your compact library\n\nStores up to **10 documents**, with up to **4 pinned**. Content is compressed only when it saves space. Scrolling saves position metadata only.\n\nUpdating a file with the same name replaces the stored copy. You can export and restore a backup in a newer Folio HTML build.\n\n## Every format follows its rules\n\n**MD and DOCX** share a unified reading style. **TXT** stays literal. **PDF** keeps page layout. **DOC** opens as plain text without original formatting. See Help for details and limitations.\n`
 },
 cs:{
  tagline:'Univerzální čtečka',guideName:'Průvodce čtečkou',openTocAria:'Otevřít obsah',
  modeAria:'Režim zobrazení',modeAuto:'Automaticky',modeWide:'Na šířku · PC',
  libraryTitleAttr:'Poslední dokumenty',libraryAria:'Knihovna dokumentů',
  themeAria:'Přepnout světlý a tmavý vzhled',langTitle:'Přepnout jazyk (EN / CS)',langAria:'Přepnout jazyk',
  helpAria:'Nápověda',openFile:'Otevřít soubor',openShort:'Otevřít',
  yourDoc:'TVŮJ DOKUMENT',tabToc:'Obsah',tabLinks:'Odkazy',tabSearch:'Hledat',
  queryAria:'Filtrovat nebo hledat v dokumentu',qToc:'Filtrovat kapitoly…',qLinks:'Filtrovat odkazy…',qSearch:'Hledat v celém textu…',
  loading:'Načítání…',navAria:'Navigace dokumentem',localNoAccount:'Lokálně. Bez účtu.',help:'Nápověda',
  gettingStarted:'Začínáme',docStart:'Začátek dokumentu',
  fontSizeLabel:'Velikost textu',globalToneLabel:'Globální tmavost',
  globalToneTip:v=>`Globální tmavost: ${v} % (50 % = bez úpravy)`,
  settingsTitleAttr:'Nastavení čtení a navigace',settingsAria:'Nastavení',
  fullscreenLabel:'Čtení na celou obrazovku',topLabel:'Na začátek',docAria:'Dokument',
  ready:'Připraveno',lastReadJump:'Přejít na uložené místo',exitFsAria:'Ukončit čtení na celou obrazovku',exitFsTitle:'Ukončit celou obrazovku',
  timelineAria:'Průběh čtení',busyDoc:'Načítám dokument…',busyPdf:(n,t)=>`Načítám PDF: ${n} / ${t}`,
  dropLabel:'Pusť sem dokument',close:'Zavřít',cancel:'Zrušit',open:'Otevřít',
  settingsTitle:'Vzhled a přehlednost',readingColors:'Barvy při čtení',
  toneLabel:'Tmavost pozadí',linkToneLabel:'Tmavší modrá odkazů',
  colorsHint:'Barvy se mění ihned. Globální posuvník vedle velikosti písma přidává společné ztmavení pozadí i textů, aniž mění tyto dvě hodnoty. Na 50 % je neutrální. V tmavém režimu zůstávají odkazy světlejší kvůli čitelnosti.',
  sectionNav:'Navigace v sekcích',railReturnLabel:'Kliknutím na konec čáry se vrátit na začátek sekce',
  railReturnHint:'Zahnutý konec čáry rozbalené sekce tě přesune k jejímu nadpisu. V obsahu zůstává jen jedna vodicí čára pod nadpisy druhé úrovně (##).',
  foldingTitle:'Sbalování podle nadpisů',foldEnabledLabel:'Sbalovat odpovídající sekce',
  foldRulesLabel:'Nadpis nebo téma na každý řádek',
  foldRulesPlaceholder:'Vybraná díla – rozbory a obsahy\nEpos o Gilgamešovi',
  foldMatchLabel:'Nadpis',foldContains:'Obsahuje zadaný text',foldExact:'Přesně odpovídá',
  foldHint:'Pravidlo se použije na každý výskyt. Sekce končí před dalším nadpisem stejné nebo vyšší úrovně (#, ##, ###…). Velikost písmen a druh pomlčky nerozhodují. Podnadpisy zůstanou na malé kartě; kliknutím otevřeš jejich obsah.',
  applyRules:'Použít pravidla',expandAll:'Rozbalit vše',collapseAll:'Sbalit vše',
  settingsFootHint:'Rozbalit / sbalit vše pracuje s již použitými pravidly. Vzhled, pravidla, záložka menu a stav rozbalení se ukládají automaticky. Žlutá značka ukazuje uložené místo. Při otevření dokument pokračuje na uložené pozici. Paměť je v tomto prohlížeči u této HTML stránky. Pro zachování paměti otevírej HTML ze stejného umístění. Původní soubor se nemění. Knihovnu lze zálohovat a obnovit i v jiné verzi Folia.',
  timelineNumbersLabel:'Čísla kapitol na časové ose',timelineAbove:'Těsně nad tenkou osou',timelineInside:'Uvnitř časové osy',
  optionsTitle:'Čtení a navigace',
  collapseOnOpenLabel:'Při otevření sbalit sekce kromě místa posledního čtení',
  followChapterLabel:'Automaticky posouvat obsah podle čtené kapitoly',
  showLinksLabel:'Zobrazovat záložku Odkazy',subNumbersLabel:'Čísla podnadpisů',
  subKeep:'Ponechat',subRemove:'Skrýt číslo',subDash:'Nahradit pomlčkou',
  hideSubLinesLabel:'Skrýt linky pod podnadpisy',
  optionsHint:'Úpravy podnadpisů mění pouze zobrazení, ne soubor ani odkazy. PDF zachovává vzhled stránek.',
  libraryTitle:'Tvoje knihovna',libraryIntro:'Rozečtené dokumenty. Přesně tam, kde jsi skončil.',
  backupExport:'Export knihovny',backupImport:'Obnovit zálohu',persistStorage:'Chránit úložiště',
  libraryFoot:'10 dokumentů · 4 připnuté. Paměť patří tomuto prohlížeči. Pro přenos do nové verze HTML a pro zálohu použij export. Připnutí nebrání vymazání dat prohlížečem.',
  libraryEmpty:'Tvoje rozečtené dokumenty se objeví tady.<br>Otevři první soubor.',
  storageStatus:(n,p)=>`${n} / 10 dokumentů · ${p} / 4 připnuté`,
  storageUnavailable:m=>'Úložiště není dostupné: '+m,
  pin:'Připnout',unpin:'Odepnout',removeLib:'Odstranit z knihovny',removePrefix:'Odstranit ',
  maxPins:'Připnout lze nejvýše 4 dokumenty.',missingContent:'Uložený obsah chybí.',
  pdfPassTitle:'Heslo PDF',pdfPassPrompt:'PDF je chráněné heslem.',pdfPassWrong:'Nesprávné heslo. Zkus to znovu.',
  pdfOpenErr:m=>'PDF nelze otevřít: '+m,pageN:n=>'Strana '+n,pageOf:(n,t)=>`Strana ${n} / ${t}`,
  pdfRendering:'Vykresluji stranu…',pdfTextCopy:'Text stránky · výběr a kopírování',
  pdfNoText:'Stránka neobsahuje textovou vrstvu (OCR není součástí)',
  pdfRenderErr:'Stranu se nepodařilo vykreslit. Text je dostupný níže.',
  convLicenses:'Licence převodníků DOC, DOCX a PDF',licenses:'Licence',
  storageBlocked:'Prohlížeč nepovolil uložení nastavení. Povol pro tuto stránku místní úložiště.',
  railBack:t=>'Na začátek sekce: '+t,foldClose:'− Sbalit',foldOpen:'+ Rozbalit',
  foldMore:n=>`+ ${n} ${pl(n,'další téma','další témata','dalších témat')} · rozbalit`,
  ruleCount:n=>`${n} ${pl(n,'odpovídající sekce','odpovídající sekce','odpovídajících sekcí')} v tomto dokumentu`,
  rulesReady:n=>`${n} ${pl(n,'sekce připravena','sekce připraveny','sekcí připraveno')} ke sbalování.`,
  relLink:'Relativní nebo nepodporovaný odkaz: ',imgAbs:'Obrázek: vyžaduje absolutní URL',
  searchEmpty:'Hledej v celém dokumentu',
  navToc:n=>`${n} ${pl(n,'kapitola','kapitoly','kapitol')}`,navLinks:n=>`${n} ${pl(n,'odkaz','odkazy','odkazů')}`,
  navSearch:n=>`${n} ${pl(n,'nalezený blok','nalezené bloky','nalezených bloků')}`,
  statsPages:n=>`${n} ${pl(n,'strana','strany','stran')}`,statsChapters:n=>`${n} ${pl(n,'kapitola','kapitoly','kapitol')}`,
  dbBlocked:'Úložiště používá jiná otevřená verze Folia.',dbAborted:'Ukládání přerušeno.',
  libFull:'Knihovna je plná.',libUpdated:'Uložená verze byla aktualizována. Pozice začíná od začátku.',
  savePosErr:'Pozici se nepodařilo uložit do knihovny.',
  savedPos:p=>`Uložená pozice ${p} %`,savedShort:p=>`↩ Uloženo ${p} %`,
  tooLarge:'Soubor přesahuje limit 200 MB pro tuto čtečku.',
  docxNotice:'DOCX převeden do čtecího stylu; některé prvky Wordu nemají ekvivalent.',
  docNotice:'Starý DOC: zobrazen text bez původního formátování.',
  unsupportedFmt:'Tento formát zatím není podporovaný. Použij MD, TXT, PDF, DOCX nebo DOC.',
  win1250:'Text načten jako Windows-1250.',
  binaryFile:'Soubor obsahuje binární data, nejde o podporovaný text.',
  libSaveErr:m=>'Dokument lze číst, ale neuložil se do knihovny: '+m,
  openErr:'Soubor nelze otevřít.',
  backupName:'Folio-knihovna.json',backupErr:m=>'Záloha se nepodařila: '+m,
  invalidBackup:'Neplatná záloha Folia.',corruptBackup:'Poškozený záznam zálohy.',
  noLibSpace:'V knihovně není dost místa. Nejprve odstraň některé dokumenty.',
  restored:n=>`Obnoveno ${n} ${pl(n,'dokument','dokumenty','dokumentů')}. Existující názvy zůstaly zachované.`,
  restoreErr:m=>'Obnova se nepodařila: '+m,
  persistGranted:'Prohlížeč povolil trvalé úložiště.',
  persistDenied:'Prohlížeč trvalé úložiště nepovolil. Použij také export knihovny.',
  persistNA:'Trvalé úložiště zde není dostupné.',
  linkUnresolved:'Cíl odkazu se nepodařilo jednoznačně najít.',
  timelineHint:' · klikni na značku kapitoly',
  compGzip:(s,p)=>`Uloženo ${s} kB · úspora ${p} %`,
  compDocx:s=>`Uloženo ${s} kB · DOCX již obsahuje ZIP kompresi`,
  compRaw:s=>`Uloženo ${s} kB · bez další komprese`,
  compNA:'Velikost uložené kopie není dostupná',
  helpHtml:`<h2>Jeden prostor pro tvoje dokumenty.</h2>
<p><b>Markdown</b> zachovává nadpisy, tabulky, seznamy, odkazy a bezpečné HTML. <b>TXT a další textové soubory</b> zobrazují doslovný text včetně mezer. UTF-8 a UTF-16 s BOM se rozpoznají automaticky, starší text používá Windows-1250.</p>
<p><b>DOCX</b> zachovává významové formátování, tabulky a vložené obrázky ve sjednoceném čtecím stylu. Rozvržení stránek, plovoucí objekty a některé styly Wordu se mohou lišit. <b>Starý DOC</b> podporuje získání textu, nikoli původního formátování; chráněné nebo neobvyklé soubory nemusí být podporované.</p>
<p><b>PDF</b> se vykresluje po stránkách. Obsah využívá záložky PDF, jinak čísla stránek. Hledání pracuje s existující textovou vrstvou; naskenované stránky lze prohlížet, ale bez OCR v nich nelze hledat. Text pod stránkou lze rozbalit a kopírovat. Některé vzácné fonty a obrazové kodeky nemusí být v offline režimu dostupné.</p>
<p><b>Knihovna ▤</b> ukládá nejvýše 10 souborů. Až 4 připnuté dokumenty se automaticky nevyřazují, ostatní se nahrazují od nejdéle neotevřeného. Stejný název znamená stejný dokument: při změně obsahu se uložená kopie nahradí a pozice resetuje. Při čtení se ukládají jen metadata, nikoli celý soubor.</p>
<p><b>Paměť prohlížeče není záloha.</b> Anonymní režim, čištění dat a mobilní náhledy mohou paměť smazat či oddělit. Otevírej stále stejné HTML ve stejném prohlížeči. Přesun mezi verzemi, zařízeními a prohlížeči zajistí Export / Obnovit v knihovně. Nová lokální cesta nemusí sdílet úložiště. Připnutí brání vyřazení aplikací, nikoli vymazání prohlížečem.</p>
<p><b>Telefon:</b> ☰ otevře kapitoly a hledání. ⛶ skryje lišty; × nebo Escape vrátí běžný režim. Prohlížeč musí podporovat spouštění lokálního HTML. Systémový náhled souboru nemusí fungovat.</p>
<p><b>Časová osa:</b> tenké čáry oddělují hlavní kapitoly. Osamocený nadpis první úrovně se považuje za název dokumentu, další úroveň za hlavní kapitoly. Kliknutí přesune čtení; prostřední číslo udává procenta. Délka se při měření a sbalování zpřesňuje. Žlutá značka ukazuje uložené místo.</p>
<p>Hledání Ctrl+F prochází také skryté a nevykreslené části. Zobrazuje odpovídající bloky a zvýrazňuje shody. Sbalování nastavíš podle nadpisů přes ⚙. Externí obrázky v Markdownu potřebují internet; dokumenty samotné se na server neposílají. Limit jednoho souboru je 200 MB, praktický limit závisí na zařízení.</p>
<p>Použité knihovny: <a href="https://github.com/markedjs/marked">Marked</a>, <a href="https://github.com/mwilliamson/mammoth.js">Mammoth</a>, <a href="https://mozilla.github.io/pdf.js/">PDF.js</a>, <a href="https://github.com/morungos/node-word-extractor">word-extractor</a>. · Folio Universal v${FOLIO_VERSION}</p>`,
  guideMd:`# Folio Universal\n\n## Všechno tvoje čtení. Na jednom místě.\n\nOtevři **Markdown, text, PDF nebo Word**. Knihovna **▤** si dokument zapamatuje a příště naváže tam, kde jsi skončil.\n\n> Dokument zůstává v tomto prohlížeči. Bez účtu, bez nahrávání na server.\n\n## Méně lišt, více prostoru\n\nNa telefonu najdeš obsah pod **☰**. Tlačítko **⛶** otevře nerušené čtení. Velikost textu nastavíš pomocí **Aa**, vzhled a sbalování přes **⚙**.\n\n### Přehledné kapitoly\n\nHlavní kapitoly mají výraznější řádek, podkapitoly odsazení a vodicí linku. Čárky dole ukazují hranice hlavních kapitol.\n\n### Hledání v celém dokumentu\n\nPoužij kartu **Hledat** nebo **Ctrl+F**. Prohledávají se i části, které zrovna nejsou na obrazovce.\n\n## Tvoje malá knihovna\n\nPamatuje si **10 dokumentů**, z toho můžeš **4 připnout**. Obsah se komprimuje, jen když to šetří místo. Posouvání ukládá pouze pozici.\n\nPři aktualizaci souboru se stejným názvem se nahradí uložená verze. Zálohu knihovny si můžeš exportovat a obnovit v novém HTML.\n\n## Každý formát má svoje pravidla\n\n**MD a DOCX** používají společný čtecí styl. **TXT** zůstává doslovným textem. **PDF** zachovává stránky. **DOC** se otevírá jako text bez původního formátování. Podrobnosti a omezení najdeš v nápovědě.\n`
 }
};
const pl=(n,one,few,many)=>n===1?one:n>=2&&n<=4?few:many;
let currentLang='en';try{if(localStorage.getItem(I18N_KEY)==='cs')currentLang='cs';}catch{}
function tr(key,...args){const v=I18N[currentLang][key]??I18N.en[key];return typeof v==='function'?v(...args):v;}
function pct(n){return Math.round(n)+(currentLang==='cs'?' %':'%');}
function fmtSizeKB(bytes){return new Intl.NumberFormat(currentLang,{maximumFractionDigits:1}).format(bytes/1024);}
function fmtDate(ts){return new Date(ts).toLocaleDateString(currentLang);}
function queryPlaceholder(){return tab==='search'?tr('qSearch'):tab==='links'?tr('qLinks'):tr('qToc');}
function updateStats(){if(!data.blocks.length){$('stats').textContent=tr('ready');return;}$('stats').textContent=(currentRecord?fmtSizeKB(currentRecord.size)+' kB · ':'')+(pdfDocument?tr('statsPages',pdfDocument.numPages):tr('statsChapters',data.toc.length));}
function applyLanguage(){
 document.documentElement.lang=currentLang;
 document.body.dataset.drop=tr('dropLabel');
 for(const el of document.querySelectorAll('[data-i18n]'))el.textContent=tr(el.dataset.i18n);
 for(const el of document.querySelectorAll('[data-i18n-html]'))el.innerHTML=tr(el.dataset.i18nHtml);
 for(const el of document.querySelectorAll('[data-i18n-title]'))el.title=tr(el.dataset.i18nTitle);
 for(const el of document.querySelectorAll('[data-i18n-aria]'))el.setAttribute('aria-label',tr(el.dataset.i18nAria));
 for(const el of document.querySelectorAll('[data-i18n-placeholder]'))el.placeholder=tr(el.dataset.i18nPlaceholder);
 for(const opt of document.querySelectorAll('#langBtn [data-lang-pick]'))opt.classList.toggle('active',opt.dataset.langPick===currentLang);
 if($('query'))$('query').placeholder=queryPlaceholder();
 if(typeof globalTone!=='undefined'&&$('globalTone'))$('globalTone').title=tr('globalToneTip',globalTone);
 if($('globalValue')&&typeof globalTone!=='undefined')$('globalValue').textContent=pct(globalTone);
 if($('toneValue')&&typeof tone!=='undefined')$('toneValue').textContent=pct(tone);
 if($('linkValue')&&typeof linkTone!=='undefined')$('linkValue').textContent=pct(linkTone);
 if(typeof data!=='undefined'&&data.toc){for(const h of data.toc)if(h.autoPage)h.title=tr('pageN',h.autoPage);}
 if(typeof isGuideDoc!=='undefined'&&isGuideDoc){documentName=tr('guideName');$('filename').textContent=documentName;$('filename').title=documentName;}
 if(typeof documentName!=='undefined'&&documentName)document.title=documentName+' — Folio Universal';
 if(typeof updateStats==='function'&&typeof data!=='undefined')updateStats();
 if(typeof updateRuleCount==='function'&&$('settings')?.open)updateRuleCount();
 if(typeof updateBookmark==='function'&&typeof documentState!=='undefined')updateBookmark();
 if(typeof lastPasswordReason!=='undefined'&&$('pdfPassword')?.open)$('passwordInfo').textContent=lastPasswordReason===2?tr('pdfPassWrong'):tr('pdfPassPrompt');
}
function setLanguage(next){
 if(!I18N[next]||next===currentLang)return;
 const wasGuide=typeof isGuideDoc!=='undefined'&&isGuideDoc;
 const keepAnchor=!wasGuide&&typeof data!=='undefined'&&data.blocks.length?getAnchor():null;
 currentLang=next;try{localStorage.setItem(I18N_KEY,next);}catch{if(typeof storageNotice==='function')storageNotice();}
 applyLanguage();
 if(wasGuide&&typeof loadGuide==='function'){loadGuide();return;}
 if(typeof data!=='undefined'&&data.blocks.length){
  tickKey='';navRows.forEach(row=>row.item=null);
  clearBlocks();render();
  if(typeof filterNav==='function'){const sc=$('navScroll').scrollTop;filterNav();$('navScroll').scrollTop=sc;renderNav();}
  if(keepAnchor)restoreAnchor(keepAnchor);
 }
 if($('library')?.open&&typeof showLibrary==='function')showLibrary();
}
function loadGuide(){return load(tr('guideMd'),tr('guideName'),null,true);}
