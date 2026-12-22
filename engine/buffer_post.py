"""Post a finished video to TikTok through Buffer.

  python3 engine/buffer_post.py stories/<dir>            # publish now (automatic publishing)
  python3 engine/buffer_post.py stories/<dir> --draft    # save as a Buffer draft only (testing)

Auth: the Buffer API key is injected by the session's network proxy for api.buffer.com and
uploads.buffer.com, so no key is stored here. Writes the result to stories/<dir>/out/buffer.json.
"""
import base64, json, os, sys, time, urllib.request, urllib.error
API, UPLOADS = 'https://api.buffer.com', 'https://uploads.buffer.com/uploads'
AUTH = {'Authorization': 'Bearer ' + os.environ.get('BUFFER_API_KEY', 'proxy-injected')}

def gql(query, variables=None):
    req = urllib.request.Request(API, data=json.dumps({'query': query, 'variables': variables or {}}).encode(),
                                 headers={**AUTH, 'Content-Type': 'application/json'})
    try:
        d = json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e:
        sys.exit(f'Buffer API HTTP {e.code}: {e.read().decode()[:500]}')
    if d.get('errors'): sys.exit('Buffer API error: ' + json.dumps(d['errors'])[:800])
    return d['data']

def b64(s): return base64.b64encode(s.encode()).decode()

def main():
    story = sys.argv[1].rstrip('/'); draft = '--draft' in sys.argv
    name = os.path.basename(story); mp4 = os.path.join(story, 'out', 'final.mp4')
    caption = open(os.path.join(story, 'caption.txt')).read().strip()
    org = gql('query { account { organizations { id } } }')['account']['organizations'][0]['id']
    chans = gql('query($o: OrganizationId!) { channels(input: { organizationId: $o }) { id service name isQueuePaused } }', {'o': org})['channels']
    tiktok = [c for c in chans if c['service'] == 'tiktok']
    if not tiktok: sys.exit('No TikTok channel connected in Buffer')
    ch = tiktok[0]
    # 1) upload the video (single tus request; our files are far below the 100 MB per-request limit)
    data = open(mp4, 'rb').read()
    req = urllib.request.Request(UPLOADS, data=data, method='POST', headers={**AUTH, 'Tus-Resumable': '1.0.0',
        'Content-Type': 'application/offset+octet-stream', 'Upload-Length': str(len(data)),
        'Upload-Metadata': f'filename {b64(name + ".mp4")},organizationId {b64(org)}'})
    try:
        r = urllib.request.urlopen(req, timeout=600); body = r.read().decode()
    except urllib.error.HTTPError as e:
        sys.exit(f'Upload failed HTTP {e.code}: {e.read().decode()[:500]}')
    asset = json.loads(body) if body.strip().startswith('{') else {}
    aid = asset.get('id')
    if not aid: sys.exit(f'Upload gave no asset id: {body[:300]}')
    print('uploaded asset', aid, asset.get('status'))
    # 2) wait until Buffer has processed it
    status = asset.get('status'); waited = 0
    while status != 'ready':
        if status == 'failed': sys.exit('Buffer could not process the video (asset failed)')
        if waited > 600: sys.exit('Timed out waiting for Buffer to process the video')
        time.sleep(5); waited += 5
        q = gql('query($o: OrganizationId!, $ids: [String!]!) { assets(input: { organizationId: $o, ids: $ids }) { edges { node { id status } } } }', {'o': org, 'ids': [aid]})
        edges = q['assets']['edges']; status = edges[0]['node']['status'] if edges else 'processing'
    # 3) create the post
    inp = {'channelId': ch['id'], 'text': caption, 'schedulingType': 'automatic', 'mode': 'shareNow', 'aiAssisted': True,
           'assets': [{'video': {'id': aid, 'metadata': {'thumbnailOffset': 1200}}}],
           'metadata': {'tiktok': {'isAiGenerated': True}}}
    if draft: inp['saveToDraft'] = True
    res = gql('mutation($i: CreatePostInput!) { createPost(input: $i) { __typename ... on PostActionSuccess { post { id status dueAt } } ... on MutationError { message } } }', {'i': inp})['createPost']
    out = {'story': name, 'channel': ch['name'], 'draft': draft, 'asset': aid, 'result': res, 'at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())}
    json.dump(out, open(os.path.join(story, 'out', 'buffer.json'), 'w'), indent=1)
    if res.get('__typename') != 'PostActionSuccess': sys.exit('Buffer refused the post: ' + json.dumps(res))
    pid = res['post']['id']
    if draft:
        print(f"Saved as Buffer draft (channel {ch['name']}): post {pid}"); return
    # 4) wait for TikTok to confirm (usually 1-3 minutes)
    for _ in range(40):
        time.sleep(15)
        p = gql('query($id: PostId!) { post(input: { id: $id }) { status sentAt externalLink error { message } } }', {'id': pid})['post']
        if p['status'] != 'sending': break
    out['final'] = p; json.dump(out, open(os.path.join(story, 'out', 'buffer.json'), 'w'), indent=1)
    if p['status'] == 'sent':
        print(f"POSTED to TikTok ({ch['name']}): {p.get('externalLink') or 'link not available yet'}")
    else:
        sys.exit(f"NOT POSTED: Buffer status {p['status']}: {(p.get('error') or {}).get('message', 'no error message')}")

if __name__ == '__main__':
    main()
