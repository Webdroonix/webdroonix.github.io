#!/usr/bin/env python3
"""Strona główna webdroonix.github.io = kopia Niezbędnika (z /ha-niezbednik/) pod czystym adresem.
Dodaje <base href="/ha-niezbednik/">, żeby obrazki, ikony i projekty ładowały się z Niezbędnika,
oraz mały skrypt: linki #sekcja przewijają stronę zamiast przenosić na /ha-niezbednik/#sekcja."""
import re
import sys
import urllib.request

ZRODLO = "https://webdroonix.github.io/ha-niezbednik/"
BAZA = "/ha-niezbednik/"
FIX = """<script>/* webdroonix.github.io: linki w obrębie strony bez zmiany adresu */
(function(){function idz(id){if(id===''||id==='top'){scrollTo({top:0,behavior:'smooth'});return true}var e=document.getElementById(id);if(e){e.scrollIntoView({behavior:'smooth'});return true}return false}
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href]');if(!a||ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
var u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname!=='%s'||!u.hash||/^#kartka=/.test(u.hash))return;if(idz(decodeURIComponent(u.hash.slice(1))))ev.preventDefault()},false)})();</script>""" % BAZA

html = urllib.request.urlopen(urllib.request.Request(ZRODLO + "?kopia=1", headers={"Cache-Control": "no-cache"}), timeout=60).read().decode("utf-8")
if 'name="nz-wersja"' not in html:
    sys.exit("to nie wygląda na Niezbędnik – nie nadpisuję")
html, n = re.subn(r"<head([^>]*)>", lambda m: f'<head{m.group(1)}>\n<base href="{BAZA}">\n{FIX}', html, count=1)
if not n:
    sys.exit("brak <head>")
open(sys.argv[1] if len(sys.argv) > 1 else "index.html", "w", encoding="utf-8").write(html)
print("index.html z Niezbędnika:", re.search(r'name="nz-wersja" content="([^"]+)"', html).group(1))
