"""Social-media report: how each TikTok post is doing (views, likes, comments, shares, watch time), from Buffer.

  python3 engine/stats.py            # prints a table and writes content/performance.md

Used by the Monday review (CLAUDE.md) to decide what to make more or less of.
"""
import json, sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from buffer_post import gql

org = gql('query { account { organizations { id } } }')['account']['organizations'][0]['id']
q = '''query($o: OrganizationId!) { posts(first: 60, input: { organizationId: $o, filter: { status: [sent] } }) {
  edges { node { id text sentAt externalLink channelService metrics { type value } } } } }'''
posts = [e['node'] for e in gql(q, {'o': org})['posts']['edges'] if e['node']['channelService'] == 'tiktok']
plan = json.load(open('content/plan.json'))['items']
def category(text):
    first = text.strip().splitlines()[0][:60] if text else ''
    for i in plan:
        cap = os.path.join(i.get('story', ''), 'caption.txt')
        if i.get('story') and os.path.exists(cap) and open(cap).read().strip().splitlines()[0][:60] == first:
            return i.get('category', '?'), i['id']
    return '?', first[:30]
rows = []
for p in sorted(posts, key=lambda p: p['sentAt'] or ''):
    m = {x['type']: x['value'] for x in p['metrics']}
    cat, name = category(p['text'])
    rows.append((p['sentAt'][:10], cat, name, int(m.get('views', 0)), int(m.get('reactions', 0)), int(m.get('comments', 0)), int(m.get('shares', 0)), round(m.get('averageTimeWatched', 0), 1), p['externalLink'] or ''))
hdr = '| date | format | video | views | likes | comments | shares | avg watch (s) |\n|---|---|---|---|---|---|---|---|\n'
body = ''.join(f'| {r[0]} | {r[1]} | [{r[2]}]({r[8]}) | {r[3]} | {r[4]} | {r[5]} | {r[6]} | {r[7]} |\n' for r in rows)
by = {}
for r in rows: by.setdefault(r[1], []).append(r)
summ = '\n| format | posts | avg views | avg likes | avg shares |\n|---|---|---|---|---|\n' + ''.join(
    f'| {c} | {len(v)} | {sum(x[3] for x in v)//len(v)} | {sum(x[4] for x in v)//len(v)} | {sum(x[6] for x in v)//len(v)} |\n' for c, v in sorted(by.items()))
open('content/performance.md', 'w').write('# TikTok performance (from Buffer; updated by engine/stats.py)\n\nMetrics can lag a day or two behind TikTok.\n\n' + hdr + body + summ)
print(hdr + body + summ)
