const fs=require('node:fs')
const site='https://portfolyo-seven-beta.vercel.app/'
const github='https://github.com/leya1133'
const linkedin='https://www.linkedin.com/in/layan-bassout-6055172a5/'
const mail='besudleyyen@gmail.com'
for(const en of [false,true]){
 const t=(tr,eng)=>en?eng:tr
 const file=(id,english=en)=>id+(english?'-en':'')+'.html'
 const home=file('index')
 const repo=name=>name?`<a class="link" href="${github}/${name}">GitHub ↗</a>`:''
 const gallery=(names,alt)=>`<div class="photos">${names.map((n,i)=>`<a class="print" href="media/${n}.webp"><img loading="lazy" src="media/${n}.webp" alt="${alt} · ${i+1}"></a>`).join('')}</div>`
 const nav={research:t('Araştırma','Research'),kuayz:'KUAYZ',deneyim:t('Deneyim','Experience'),projeler:t('Projeler','Projects'),sertifikalar:t('Eğitim','Education'),iletisim:t('İletişim','Contact')}
 const chapters=Object.keys(nav)
 function pager(id){
   const current=chapters.indexOf(id)
   function step(direction){
     const index=(current+direction+chapters.length)%chapters.length
     const target=chapters[index]
     const label=direction<0?t('← Önceki kübit','← Previous qubit'):t('Sonraki kübit →','Next qubit →')
     return `<a data-step="${direction}" href="#${target}"><span>${label}</span>Qubit ${index+1} · ${nav[target]}</a>`
   }
   return `<div class="pager" role="navigation" aria-label="${t('Kübitler arası geçiş','Qubit navigation')}">
     ${step(-1)}<a class="hub" href="#machine" aria-label="${t('Katmanlara dön','Back to layers')}">${current+1}/${chapters.length}</a>${step(1)}
   </div>`
 }
 const availability=t('Bahar 2027 · Uzun dönem iş yeri eğitimine açığım','Spring 2027 · Open to long-term work placements')
 function page(id,title,desc,body){
 const contactPager=id==='index'?pager('iletisim'):''
 const url=site+(file(id)==='index.html'?'':file(id))
 fs.writeFileSync(file(id),`<!doctype html>
<html lang="${t('tr','en')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="${t('en','tr')}" href="${site+(file(id,!en)==='index.html'?'':file(id,!en))}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:image" content="${site}media/layan-portrait.jpg">
<link rel="icon" href="data:,"><link rel="stylesheet" href="portfolio.css"><script src="yeni.js"></script></head>
<body class="${id==='index'?'home':'detail'}"><a class="skip" href="#main">${t('İçeriğe geç','Skip to content')}</a>
<header><a class="brand" href="${home}">LB<i>.</i></a><nav>${Object.entries(nav).map(([k,v])=>`<a href="${id==='index'?'':home}#${k}">${v}</a>`).join('')}</nav>
<div class="tools"><a id="language" href="${file(id,!en)}" aria-label="${t('English','Türkçe')}">${t('<b>TR</b> / EN','TR / <b>EN</b>')}</a>
<button id="theme" aria-label="${t('Gece laciverti','Midnight navy')}">◐</button></div></header>
<main id="main">${body}</main><dialog id="viewer"><button aria-label="${t('Kapat','Close')}">×</button><img alt=""></dialog>
<footer id="iletisim">${contactPager}<small>Qubit 6 — ${nav.iletisim}</small><h2>${t('Birlikte çalışalım.','Let’s work together.')}</h2><p>${availability}</p>
<a class="link" href="mailto:${mail}">${mail} ↗</a> <a href="${linkedin}">LinkedIn ↗</a> <a href="${github}">GitHub ↗</a>${contactPager}</footer></body></html>`)
 }
 const projects=[
 ['FifthWave · '+t('5G ve yapay zekâ ile yol güvenliği','5G and AI for road safety'),'YOLOv11 · 5G CAMARA QoD · WebRTC · WebSocket','fifthwave-smart-road-safety',['teknofest-fifthwave','teknofest-puan'],
 t('Sürücü davranışlarını görüntüden tanıma|Görüntüleri topladım, etiketledim ve temizledim.|TEKNOFEST için YOLOv11 modülünü veri artırmayla geliştirdim. 5G ve görüntü aktarımı sistem mimarisinin parçası.|Küçük nesneler ve sınıf dengesizliği|Davranış tespit modülü geliştirildi.|Nesne tespiti ve veri hazırlama','Recognising driver behaviour from video|I collected, labelled and cleaned images.|I developed the TEKNOFEST YOLOv11 module with data augmentation. The wider design includes 5G and video transport.|Small objects and class imbalance|Driver detection module developed.|Object detection and data preparation')],
 ['RF Modulation Classification','RadioML 2018 · 1D-ResNet · db4','',[],
 t('24 modülasyon sınıfını ayırma|I/Q sinyallerinin işlenmesi ve model değerlendirmesi üzerinde çalıştım.|db4 dalgacıklarıyla gürültü giderme ve iki başlıklı 1D-ResNet|Gürültü altında ayırt edici sinyal özelliklerini korumak|Model değerlendirme çalışması|Sinyal işleme ve çok çıktılı ağlar','Distinguishing 24 modulation classes|I worked on I/Q preprocessing and model evaluation.|db4 wavelet denoising and a dual-head 1D-ResNet|Preserving discriminative features in noise|Model evaluation study|Signal processing and multi-output networks')],
 ['API-DocVerify','GitHub REST API · OpenAPI · Swagger · FastAPI','Yaz-l-m-ge-erleme-API-doc',[],
 t('API belgeleri ile servis davranışının tutarlılığı|Manuel test senaryoları hazırladım.|OpenAPI tanımlarını gerçek yanıtlarla karşılaştırma|Parametre koşullarını testlere dönüştürmek|6 uç nokta, 38 parametre, 18 manuel senaryo|API sözleşme testi','Consistency between API documentation and service behaviour|I prepared manual test scenarios.|Compare OpenAPI definitions with actual responses|Translating parameter constraints into tests|Manual scope covers 6 endpoints, 38 parameters and 18 scenarios. The public repository documents 3 GET operations.|API contract testing')],
 ['TÜBİTAK 2209-A · '+t('Deprem sonrası yardım','Post-earthquake relief'),'PWA · WebSocket · NLP','',['tubitak'],
 t('Kesintili bağlantıda yardım koordinasyonu|Kabul edilen araştırma projesinin yürütücüsüyüm.|Planlanan mimaride çevrimdışı PWA, canlı güncellemeler ve NLP ile ihtiyaç sınıflandırması var.|Bağlantı geri geldiğinde talepleri eşitlemek|Proje kabul edildi, modüller plan aşamasında.|Araştırma tasarımı ve sistem planlama','Coordinating aid with intermittent connectivity|I lead the accepted research project.|Planned offline PWA, live updates and NLP-based needs classification|Synchronising requests after reconnection|Proposal accepted, modules planned.|Research design and systems planning')],
 ['Mindigo · UNICEF & Habitat',t('Yapay zekâ · Ürün tasarımı','AI · Product design'),'', ['demoday-sahne','demoday-sunum'],
 t('Öğrenme içeriklerini çocuk gelişimine uyarlama|Takım kaptanı olarak ürün tasarımını yönettim.|Yapay zekâ ile kişiselleştirilmiş öğrenme akışı tasarımı|Farklı gelişim ihtiyaçlarını tek deneyimde karşılamak|179 takım arasında ilk 17|Ürün geliştirme ve ekip yönetimi','Adapting learning content to child development|As team captain I led product design.|Designed a personalised AI learning flow|Accommodating different developmental needs|Top 17 of 179 teams|Product development and team leadership')],
 [t('Kripto para tahmin platformu','Cryptocurrency forecasting platform'),'FastAPI · React · TypeScript · XGBoost · LightGBM · Random Forest','',[],
 t('Üç modelin tahminlerini karşılaştırma|API ve arayüzü geliştirdim.|Model çıktılarını aynı panelde görselleştirdim.|Farklı çıktı biçimlerini arayüze bağlamak|Entegre tahmin paneli|Model servisleri ve veri görselleştirme','Comparing predictions from three models|I developed the API and interface.|Visualised model outputs in a shared dashboard|Integrating different output formats|Integrated forecasting dashboard|Model serving and data visualisation')]
 ]
 const jobs=[
 ['Tahweel','AI Engineer','02 — 09 / 2026',['tahweel'],t('Bir model değişikliği sonrası fintech asistanı bazı hizmetleri yanlış açıklıyordu. Arapça ve İngilizce konuşma akışlarında niyet tespitini, LLM sistem istemlerini ve bilgi tabanını güncelledim. Ülkeye göre para transferi, ücret ve mobil bakiye yükleme kurallarını senaryo testleriyle denetledim.','After a model change, the fintech assistant gave inaccurate service information. I revised intent detection, LLM prompts and the knowledge base for Arabic and English conversations. I systematically tested country-specific transfers, fees and mobile top-ups.')],
 ['Prodrom','AI Engineering Intern','07 — 08 / 2026',['prodrom-calisma','prodrom-teknokent'],t('Güvenlik ekiplerinin CVE kayıtlarını önceliklendirmesi için ilgili bilgileri getiren, özetleyen ve sınıflandıran bir RAG asistanı geliştirdim.','I built a RAG assistant that retrieves, summarises and classifies CVE records to help security teams prioritise vulnerabilities.')+' '+repo('cve-pulse')+'<p>'+t('Test Your Idea’da SaaS fikirlerini değerlendiren beş uzman CrewAI ajanını Python asyncio ile paralel çalıştırdım. Sonuçları grafikler ve PDF raporlarında birleştirdim.','In Test Your Idea I coordinated five specialist CrewAI agents in parallel with Python asyncio to evaluate SaaS ideas. I combined their findings in charts and PDF reports.')+' '+repo('test-your-idea')+'</p>'],
 ['AppBerrySoft','Software Engineering Intern','07 — 08 / 2025',['appberrysoft'],t('Elektrikli araç şarj platformunda servis verilerini arayüze taşımak için React, Vite ve shadcn/ui ile bileşenler geliştirdim. Supabase veri entegrasyonuna katkı sağladım.','I built React components with Vite and shadcn/ui to display service data on an EV charging platform and contributed to Supabase integration.')]
 ]
 const activityGroup=(title,items)=>`<div class="activity-group"><h3 class="events-title">${title}</h3>
 ${items.map(([name,photos])=>`<article class="event"><h4>${name}</h4>${gallery(photos,name)}</article>`).join('')}</div>`
 const courses=[
 ['Edureka','Quantum Computing Algorithms and Programming',t('Tamamlandı','Completed')],
 ['IBM · Coursera','Python for Data Science and AI','2025'],
 ['Google · Coursera','Start Writing Prompts like a Pro','2026'],
 ['YÖK · ODTÜ · İTÜ · Boğaziçi',t('Veri Analizi Okulu · Yapay Zekâ ve Makine Öğrenmesi','Data Analysis School · AI and Machine Learning'),'2025–26'],
 ['BTK Akademi',t('Python Programlama Dili','Python Programming'),'2025'],
 ['Öğrenci Kariyeri',t('Proje Yazım Eğitimi','Project Writing'),'2026','sertifika-proje-yazim'],
 [t('Dijital Vizyon','Digital Vision'),t('Yapay Zekâ ve Dijital Dönüşüm','AI and Digital Transformation'),'2025','dijital-vizyon-sertifika']]

 const flow=steps=>`<ol class="flow">${steps.map(x=>`<li>${x}</li>`).join('')}</ol>`
 const chart=[[622,655],[530,611]].map(([a,b],i)=>`<div class="bar"><b>${i?'D':'C'}</b><meter aria-label="${i?'D':'C'}" min="0" max="${b}" value="${a}"></meter><span>${a}/${b} · ${(100*a/b).toFixed(2).replace('.',t(',','.'))}%</span></div>`).join('')
 const studies=[
 ['compiler','AI-Driven Quantum Compiler Testing',t('Deneysel çalışma','Experimental study'),
 t('Qiskit bir devreyi optimize ederken hesaplamanın anlamını koruyor mu?','When Qiskit optimises a circuit, does it preserve the computation?'),
 'Qiskit · LLM · MQT QCEC',
 flow([t('Pass kaynak kodu','Pass source'),t('Analiz ajanı → tetikleme koşulları','Analysis agent → trigger conditions'),t('Üretim ajanı → JSON','Generator agent → JSON'),t('Doğrulama → devre','Validation → circuit'),'Qiskit transpiler',t('Eşdeğerlik kontrolü','Equivalence check')]),
 `<p>${t('Danışman','Advisor')} · Prof. Dr. Mehmet Karaköse</p>
 <h2>${t('Test girdisi nasıl seçilir?','How do we choose test inputs?')}</h2>
 <p>${t('Rastgele devreler bir optimizasyonun gerektirdiği kapı dizisini içermeyebilir. WhiteFox yaklaşımından esinlenen D modülünde ilk LLM ajanı kaynak kodundan tetikleme koşullarını çıkarır. İkincisi bu koşullara uygun kapı dizilerini önerir. JSON yapısı ve kapı parametreleri denetlendikten sonra devre Qiskit ile kurulur.','Random circuits can miss the gate sequences required for an optimisation. Inspired by WhiteFox, module D uses one LLM agent to extract trigger conditions from source code and a second to propose matching gate sequences. JSON structure and gate parameters are checked before building a Qiskit circuit.')}</p>
 <p>${t('Geçmişte başarılı olan test tohumlarına Thompson Sampling ile öncelik verme, araştırılan bir geri bildirim yöntemidir. Aşağıdaki oranlar bu yöntemin etkisini ölçmüyor.','Prioritising previously successful seeds with Thompson sampling is a feedback strategy under study. The rates below do not measure its effect.')}</p>
 <h2>${t('Arşiv deneyi · C ve D','Archived experiment · C and D')}</h2>
 <p>${t('Her modülde geçiş başına 50 devre seçildi. Beş geçişte toplam 500 devre değerlendirildi. Bir devre birden çok yapay hatayı etkinleştirebilir.','Each module contributed 50 circuits per pass across five passes, for 500 circuits overall. A single circuit can activate multiple injected faults.')}</p>
 <figure><figcaption>${t('Yakalanan / etkinleşen yapay hata denemeleri','Detected / activated injected fault trials')}</figcaption>${chart}</figure>
 <p>${t('C doğrudan üretim, D iki ajanlı üretimdir. Bu oranlar gerçek derleyici hatalarının bulunma olasılığını göstermez. Sonraki D5 çalışması farklı bir değerlendirme kullanır.','C uses direct generation and D uses two agents. These rates do not estimate detection of real compiler defects. The later D5 study uses a different evaluation.')}</p>
 <ul>${['InverseCancellation','CommutativeCancellation','Optimize1qGatesDecomposition','RemoveIdentityEquivalent','BasisTranslator'].map(x=>'<li>'+x+'</li>').join('')}</ul>
 <h2>${t('Ayrı doğrulama çalışması','Separate verification study')}</h2>
 <p>${t('Metamorfik testlerde eşdeğer olması beklenen devre varyantları karşılaştırılır. Hedef geçiş deneyinde MQT QCEC, 615 çifti eşdeğer ve 385 çifti küresel faz farkıyla eşdeğer buldu. Tüm denetimler birlikte ele alındığında 458 tam ve 542 kısmi doğrulama elde edildi. Test oracle’ının geçişe özgü kural kapsamı hâlâ geliştiriliyor.','Metamorphic testing compares variants expected to be equivalent. In the target-pass study MQT QCEC found 615 equivalent pairs and 385 equivalent up to global phase. Across all checks, 458 validations were complete and 542 partial. Pass-specific rule coverage in the test oracle remains under development.')}</p>`],
 ['seismic','Quantum Machine Learning for Seismic Event Classification',t('Araştırma önerisi','Research proposal'),
 t('Doğu Anadolu Fay Zonu’nda deprem ve endüstriyel patlatma kayıtları nasıl ayrılabilir?','How can we distinguish earthquakes from industrial blasts in the East Anatolian Fault Zone?'),
 'Python · QSVM · Qiskit · RBF-SVM',
 flow([t('Sismik kayıt','Seismic trace'),t('P/S genlik oranı + spektrum','P/S amplitude ratio + spectrum'),t('8 kübit ZZ sadakat çekirdeği','8-qubit ZZ fidelity kernel'), 'QSVM ↔ RBF-SVM',t('Bölgeler arası test','Cross-region test')]),
 `<h2>${t('Deney tasarımı','Experimental design')}</h2><p>${t('Depremler ve patlatmalar benzer dalga biçimleri üretebilir. P ve S dalgalarının genlik oranı ile spektral özellikleri aynı veri bölmelerinde iki modele vermeyi planlıyorum. QSVM için Qiskit ile sekiz kübitlik ZZ özellik haritasından sadakat çekirdeği hesaplanacak. Klasik RBF-SVM karşılaştırma modeli olacak.','Earthquakes and blasts can produce similar waveforms. I plan to provide P/S amplitude ratios and spectral features to two models using identical data splits. The QSVM will use a fidelity kernel computed from an eight-qubit ZZ feature map in Qiskit. A classical RBF-SVM will serve as the baseline.')}</p>
 <h2>${t('Genelleme ve mevcut durum','Generalisation and current status')}</h2><p>${t('Bölgeye özgü özelliklerin etkisini sınamak için bir bölgeyi eğitim dışında tutup testte kullanmayı planlıyorum. Hazırlık aşamasında microPNW örnek dalga biçimleri ve üst verileri mevcut. Bunlar Doğu Anadolu sonuçları sunmuyor. Bölgesel prototip ve model karşılaştırması henüz doğrulanmadı.','I plan to hold out a region for testing to assess sensitivity to regional characteristics. Sample microPNW waveforms and metadata are available for preparation. Regional prototype runs and model comparisons for Eastern Anatolia remain unverified.')}</p>`]]
 const research=studies.map(([id,name,status,question,stack,diagram,body],i)=>{
 const tag=`<small>Q0${i+1} / ${status}</small>`
 page(id,name+' | Layan Bassout',question,`<article class="paper"><a class="link" href="${home}#research">← ${nav.research}</a>${tag}<h1>${name}</h1><p class="lead">${question}</p><b>${stack}</b><h2>${i?t('Planlanan mimari','Proposed architecture'):t('Sistem mimarisi','System architecture')}</h2>${diagram}${body}<a class="link" href="${file(studies[1-i][0])}">${studies[1-i][1]} →</a></article>`)
 return `<article class="study"><div>${tag}<h3><a href="${file(id)}">${name}</a></h3><p>${question}</p><a class="link" href="${file(id)}">${t('Araştırmayı incele','Explore study')} ↗</a></div><div class="plot"><svg viewBox="0 0 400 136" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.6">${i?[30,68,106].map((y,j)=>`<polyline points="${Array.from({length:400},(_,x)=>x+','+(y+Math.sin(x*.7+j)*Math.cos(x*.22)*Math.exp(-Math.abs(x-95-j*42)/50)*23).toFixed(1)).join(' ')}"/>`).join(''):`<path d="M30 28H370 M30 68H370 M30 108H370 M150 28V68 M263 68V108"/><g fill="currentColor"><circle cx="150" cy="28" r="4"/><circle cx="263" cy="68" r="4"/></g><circle cx="150" cy="68" r="10"/><circle cx="263" cy="108" r="10"/>${[[70,28,'H'],[206,68,'Z'],[320,108,'X']].map(([x,y,k])=>`<rect x="${x-14}" y="${y-14}" width="28" height="28" fill="var(--paper)"/><text x="${x}" y="${y+6}" text-anchor="middle" stroke="none" fill="currentColor">${k}</text>`).join('')}`}</svg><small>${i?t('Şematik sinyal','Signal schematic')+' · ':''}${stack}</small></div></article>`
 }).join('')
 const section=(id,num,name,html)=>`<section id="${id}">${pager(id)}<h2><small>Qubit ${Number(num)} —</small> ${name}</h2>${html}${pager(id)}</section>`
 const desc=t('Fırat Üniversitesi Yazılım Mühendisliği 4. sınıf öğrencisiyim. Yapay zekâ sistemleri geliştiriyor, kuantum yazılımının güvenilirliğini araştırıyorum.','I’m a final-year Software Engineering student at Fırat University. I build AI systems and research quantum software reliability.')
 const labels=t('Problem|Katkım|Teknik yaklaşım|Mühendislik zorluğu|Durum|Yetkinlikler','Problem|My contribution|Approach|Engineering challenge|Status|Skills').split('|')
 page('index','Layan Bassout | AI Engineer &amp; Quantum Computing Researcher',desc,`
<div class="hero">
   <div class="identity">
     <div class="portrait"><img src="media/layan-portrait.jpg" width="1200" height="1600" alt="Layan Bassout" fetchpriority="high"></div>
     <div><h1>Layan <br>Bassout</h1><p>AI Engineer &amp; Quantum Computing Researcher</p></div>
   </div>
   <div class="intro">
     <p>${t('Fırat Üniversitesi’nde yazılım mühendisliği son sınıf öğrencisiyim. Tahweel’de Arapça ve İngilizce konuşan bir finans asistanı üzerinde çalıştım.','I’m a final-year software engineering student at Fırat University. At Tahweel, I worked on a financial assistant that speaks Arabic and English.')}</p>
     <p>${t('Şimdi kuantum derleyicilerini test ediyorum. Qiskit bir devreyi sadeleştirdiğinde hâlâ aynı hesabı yaptığını nasıl anlayabiliriz?','I now test quantum compilers. When Qiskit simplifies a circuit, how can we tell whether it still performs the same computation?')}</p>
   </div>
   <p class="placement">${t('2027 baharında uzun dönem iş yeri eğitimi arıyorum.','I’m looking for a long-term placement for spring 2027.')} <b>${t('GNO 3,35/4,00','GPA 3.35/4.00')}</b></p>
   <div class="actions"><a class="primary" href="#research">${t('Araştırmalarımı incele','Explore research')} →</a><a download href="Layan_CV_2026.pdf">${t("CV’yi indir","Download CV")} ↓</a><a href="${github}">GitHub ↗</a><a href="${linkedin}">LinkedIn ↗</a></div>
 </div>
 <a class="explore" href="#machine">${t("Kuantum bilgisayarla ke\u015ffet","Explore the quantum computer")} ↓</a>
 ${require('./machine.cjs')(t,nav)}
 <script defer src="cryostat.js"></script><script defer src="explorer.js"></script>
 ${section('research','01',t('Kuantum araştırmaları','Quantum research'),research)}
 ${section('kuayz','02',t('KUAYZ · Kuantum Yapay Zekâ Topluluğu','KUAYZ · Quantum AI Club'),`<article class="job"><div><small>Core Team · ${t('Fırat Üniversitesi','Fırat University')}</small><h3>2, 4 &amp; 7 ${t('Aralık','December')} 2026</h3><p>${t('Prof. Dr. Mehmet Karaköse danışmanlığında ilk kuantum eğitim serisinin organizasyonunda yer aldım. 150’den fazla katılımcıyla kuantum hesaplamayı, kuantum bilgisayarları ve yazılım ekosistemini ele aldık.','I helped organise our first quantum training series under the guidance of Prof. Dr. Mehmet Karaköse. More than 150 participants joined sessions on quantum computing, quantum computers and the software ecosystem.')}</p><a class="link" href="media/kuayz-sertifika.webp">${t('KUAYZ belgesi','KUAYZ certificate')} &#8599;</a></div></article>
<div class="kuayz-gallery">
${[['sinif',880,561,t('KUAYZ kuantum eğitimi · Sınıf fotoğrafı','KUAYZ quantum training · Classroom group photo')],
   ['atolye',962,506,t('KUAYZ · Millî Teknoloji Atölyesi’nde grup fotoğrafı','KUAYZ · Group photo at the National Technology Workshop')]]
.map(([id,w,h,alt])=>`<a class="print" href="media/kuayz-${id}.webp"><img loading="lazy" width="${w}" height="${h}" src="media/kuayz-${id}.webp" alt="${alt}"><span>${alt}</span></a>`).join('')}
</div>`)}
 ${section('deneyim','03',nav.deneyim,jobs.map(([company,role,date,photos,copy])=>`<article class="job"><div><small>${date} · ${role}</small><h3>${company==='Prodrom'?'<a href="https://www.prodrom.com/">Prodrom ↗</a>':company}</h3><div>${copy}</div></div>${gallery(photos,company)}</article>`).join(''))}
 ${section('projeler','04',nav.projeler,projects.map(([name,tech,git,images,rows])=>`<div class="project"><details><summary>${name}</summary><p class="tech">${tech}</p><dl>${rows.split('|').map((v,i)=>`<dt>${labels[i]}</dt><dd>${v}</dd>`).join('')}</dl>${repo(git)}</details>${images.length?gallery(images,name):''}</div>`).join('')+`<details><summary>${t('Proje arşivi','Project archive')}</summary><p>${t('Kütüphane yönetimi','Library management')} · Java ${repo('java-library-system')}</p><p>${t('Okul giriş sistemi','School entrance')} · PHP / SQL ${repo('school-entrance-system')}</p><p>${t('Elektrikli araç şarj yönetimi','EV charging')} · React</p><p>${t('Akıllı erişim','Smart access')} · Java</p></details>`)}
 ${section('sertifikalar','05',t('Eğitim ve sertifikalar','Education and certificates'),`
 <article class="job"><div><h3>${t('Fırat Üniversitesi · Yazılım Mühendisliği','Fırat University · Software Engineering')}</h3>
 <p>2023 — 2027 (${t('beklenen','expected')})</p><p>${t('Arapça (ana dil) · Türkçe C2 · İngilizce B2','Arabic (native) · Turkish C2 · English B2')}</p></div>
 ${gallery(['firat-uni','arge-foto'],t('Fırat Üniversitesi · Kampüs ve Ar-Ge','Fırat University · Campus and R&D'))}</article>
 ${courses.map(([issuer,name,date,img])=>`<div class="course"><b>${issuer}</b><span>${name}</span><small>${date}</small>${img?gallery([img],name):''}</div>`).join('')}
 ${activityGroup(t('Etkinlikler','Events'),[
 ['PropTech Ideathon · Finalist',['ideathon-grup','ideathon-trimind']],
 [t('Dijital Vizyon · Hackathon','Digital Vision · Hackathon'),['dijital-vizyon-calisma']]
 ])}
 ${activityGroup(t('Gönüllülük','Volunteering'),[
 [t('T3 Vakfı · Elazığ','T3 Foundation · Elazığ'),['t3-logo']],
 [t('Birleşmiş Milletler Gönüllüleri · Çevrim içi','UN Volunteers · Online'),['unv-logo']]
 ])}`)}
 `)
}
