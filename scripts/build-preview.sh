#!/usr/bin/env bash
# Builds the copy of the site used for the hosted Claude artifact preview (served under /_f/v1/).
# Not needed for normal deployment: use `npm run build` instead.
set -euo pipefail
rm -rf preview
NEXT_PUBLIC_BASE_PATH=/_f/v1 ASSET_PREFIX=/_f/v1/assets npx next build
cp -r out preview && mkdir preview/assets && mv preview/_next preview/assets/_next
rm -rf preview/_not-found preview/sitemap.xml preview/robots.txt && find preview -name "*.txt" -delete
python3 - <<'PY'
import os, re
for dp, _, fs in os.walk("preview"):
    for f in fs:
        if f.endswith(".html"):
            p = os.path.join(dp, f); s = open(p).read()
            s = re.sub(r'([\s"(])(/(?:images|og\.png|icon\.svg|apple-touch-icon\.png))', r'\1/_f/v1\2', s)
            open(p, "w").write(s.replace('\\"/images/', '\\"/_f/v1/images/'))
PY
npx next build   # restore the normal production build in ./out
