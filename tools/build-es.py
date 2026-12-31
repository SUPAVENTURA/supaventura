"""Regenera las paginas en espanol desde las bilingues. Correr despues de cambiar costa-rica-2027.html o surf-week.html:
   python3 tools/build-es.py"""
import re, html, json
B='https://supaventura.com/'
PG={'costa-rica-2027.html':('retiro-surf-mujeres-costa-rica.html','Retiro de Surf y Yoga para Mujeres en Costa Rica 2027 | Santa Teresa','Viaje de surf y yoga para mujeres en Santa Teresa, Costa Rica: 20 al 27 de marzo o 10 al 17 de abril de 2027. Vení sola o con amigas, aunque sea tu primera vez. Desde US$1.600.'),
'surf-week.html':('surf-camp-costa-rica.html','Surf Camp en Santa Teresa, Costa Rica | Semana de Surf y Yoga','Surf camp en Santa Teresa, Costa Rica: 7 noches, 5 clases de surf con videoanálisis, yoga y ceremonia de cacao. Entrada sábados y miércoles, sola, solo o con amigas. Desde US$790.')}
for src,(dst,T,D) in PG.items():
    t=open(src,encoding='utf8').read()
    alt=f'<link rel="alternate" hreflang="en" href="{B}{src}" />\n<link rel="alternate" hreflang="es" href="{B}{dst}" />\n<link rel="alternate" hreflang="x-default" href="{B}{src}" />'
    t=re.sub(r'<link rel="alternate" hreflang=[^>]*>\n?','',t)
    t=re.sub(r'(<link rel="canonical"[^>]*>)',lambda m:m[1]+'\n'+alt,t,count=1)
    open(src,'w',encoding='utf8').write(t)
    s=re.sub(r'<(\w+)([^>]*?)data-en="([^"]*)" data-es="([^"]*)"([^>]*)>(.*?)</\1>',lambda m:f'<{m[1]}{m[2]}data-en="{m[3]}" data-es="{m[4]}"{m[5]}>{m[4]}</{m[1]}>' if '<' not in m[6] else m[0],t,flags=re.S)
    s=s.replace('<html lang="en"','<html lang="es"',1)
    s=re.sub(r'<title>.*?</title>',lambda m:f'<title>{T}</title>',s,count=1,flags=re.S)
    for k in ('name="description"','property="og:description"','name="twitter:description"'): s=re.sub(rf'<meta {k} content="[^"]*"',lambda m:f'<meta {k} content="{D}"',s)
    for k in ('property="og:title"','name="twitter:title"'): s=re.sub(rf'<meta {k} content="[^"]*"',lambda m:f'<meta {k} content="{T}"',s)
    s=re.sub(r'(<link rel="canonical" href=")[^"]*',rf'\g<1>{B}{dst}',s).replace(f'property="og:url" content="{B}{src}"',f'property="og:url" content="{B}{dst}"')
    s=s.replace('og:locale" content="en_US"','og:locale" content="es_ES"').replace('og:locale:alternate" content="es_ES"','og:locale:alternate" content="en_US"')
    s=re.sub(r'<meta name="keywords"[^>]*>\n?','',s)
    qa=re.findall(r'cr-faq-q">\s*<span data-en="[^"]*" data-es="([^"]*)".*?cr-faq-a">\s*<span data-en="[^"]*" data-es="([^"]*)"',s,re.S)
    def ld(m):
        o=json.loads(m[1])
        if isinstance(o,dict) and o['@type']=='FAQPage': o['mainEntity']=[{"@type":"Question","name":html.unescape(q),"acceptedAnswer":{"@type":"Answer","text":html.unescape(a)}} for q,a in qa]
        else:
            for x in (o if isinstance(o,list) else [o]): x['name']=T.split(' | ')[0]; x['description']=D; x['url']=B+dst
        return '<script type="application/ld+json">'+json.dumps(o,ensure_ascii=False)+'</script>'
    s=re.sub(r'<script type="application/ld\+json">(.*?)</script>',ld,s,flags=re.S)
    s,n=re.subn(r"const savedLang = [^\n]*","const savedLang = 'es';",s);assert n==1
    s,n=re.subn(r"(getElementById\('langToggle'\)\.addEventListener\('click', function\(\) \{)",lambda m:m[1]+f"\n    localStorage.setItem('lang','en'); location.href='{src}'; return;",s);assert n==1
    s=s.replace('id="langToggle">ES<','id="langToggle">EN<')
    for a,(b,_,_) in PG.items(): s=re.sub(rf'(<a [^>]*href="){a}',rf'\g<1>{b}',s)
    open(dst,'w',encoding='utf8').write(s);print(dst,len(T),len(D),len(qa))
