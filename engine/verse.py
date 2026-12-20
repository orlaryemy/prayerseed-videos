"""Exact verse text: python3 engine/verse.py "Galatians 6:9" [web|kjv]  (World English Bible / KJV are public domain)"""
import json, sys, urllib.parse, urllib.request
ref = sys.argv[1]; tr = sys.argv[2] if len(sys.argv) > 2 else 'web'
url = 'https://bible-api.com/' + urllib.parse.quote(ref) + '?translation=' + tr
d = json.load(urllib.request.urlopen(url, timeout=30))
print(d['reference'], f"({d['translation_name']})"); print(d['text'].strip())
