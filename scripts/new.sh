#!/usr/bin/env bash
# Create a new prototype from the template and add it to a category on the home page:
#   scripts/new.sh <name> <category>   (category is homepage, menu-navigation, job-tracker, reset, ...)
# A category with one prototype shows its button on the top level; adding a second turns it
# into an accordion section.
set -euo pipefail
cd "$(dirname "$0")/.."
categories="$(grep -o 'category:[a-z0-9-]*:end' prototypes/index.html | cut -d: -f2 | tr '\n' ' ')"
name="${1:?Usage: scripts/new.sh <name> <category>  (name: lowercase, dashes, e.g. pricing-calculator)}"
category="${2:?Give a category as well. Categories: $categories}"
grep -q "<!-- category:$category:end -->" prototypes/index.html || { echo "No category called $category. Categories: $categories"; exit 1; }
[[ "$name" =~ ^[a-z0-9][a-z0-9-]*$ ]] || { echo "Name must be lowercase letters, numbers and dashes"; exit 1; }
dir="prototypes/$name"
[ -e "$dir" ] && { echo "$dir already exists"; exit 1; }
# pricing-calculator -> Pricing calculator
title="$(printf '%s' "${name:0:1}" | tr '[:lower:]' '[:upper:]')$(printf '%s' "${name:1}" | tr '-' ' ')"
cp -R prototypes/_template "$dir"
sed -i '' "s/__NAME__/$title/g" "$dir/index.html"
python3 - "$name" "$title" "$category" <<'PY'
import html, re, sys
name, title, cat = sys.argv[1:]
path = "prototypes/index.html"
s = open(path).read()
marker = f"<!-- category:{cat}:end -->"

def entry(href, title, pad):
    t = html.escape(title)
    return (f'{pad}<h3 class="govuk-heading-m">{t}</h3>\n'
            f'{pad}<a href="{href}" role="button" draggable="false" class="govuk-button" data-module="govuk-button">\n'
            f'{pad}  Go<span class="govuk-visually-hidden"> to {t}</span>\n'
            f'{pad}</a>\n')

row = re.search(rf'( *)<div class="jcs-row" id="{re.escape(cat)}">\n(.*?){re.escape(marker)}\n *</div>\n', s, re.S)
if not row:
    # Already an accordion section: add to the end of it
    pad = re.search(r"( *)" + re.escape(marker), s).group(1)
    s = s.replace(pad + marker, entry(f"{name}/", title, pad) + pad + marker, 1)
else:
    pad, inner = row.group(1), row.group(2)
    heading = re.search(r'<h2[^>]*>(.*?)</h2>', inner).group(1)
    button = re.search(r'<a href="([^"]+)"[^>]*data-title="([^"]*)"', inner)
    if not button:
        # Empty row: give it its button
        new = re.sub(r' *<p class="govuk-body jcs-row__empty">.*?</p>\n',
            f'{pad}  <a href="{name}/" role="button" draggable="false" class="govuk-button jcs-row__button" data-module="govuk-button" data-title="{html.escape(title)}">\n'
            f'{pad}    Go<span class="govuk-visually-hidden"> to {html.escape(title)}</span>\n'
            f'{pad}  </a>\n', row.group(0), count=1)
    else:
        # Second prototype: turn the row into an accordion section holding both
        old_href, old_title = button.group(1), html.unescape(button.group(2))
        c = pad + "    "
        new = (f'{pad}<div class="govuk-accordion__section" id="{cat}">\n'
               f'{pad}  <div class="govuk-accordion__section-header">\n'
               f'{pad}    <h2 class="govuk-accordion__section-heading">\n'
               f'{pad}      <span class="govuk-accordion__section-button" id="prototypes-heading-{cat}">{heading}</span>\n'
               f'{pad}    </h2>\n'
               f'{pad}    <div class="govuk-accordion__section-summary govuk-body jcs-count" id="prototypes-summary-{cat}"></div>\n'
               f'{pad}  </div>\n'
               f'{pad}  <div id="prototypes-content-{cat}" class="govuk-accordion__section-content">\n'
               + entry(old_href, old_title, c) + entry(f"{name}/", title, c) +
               f'{c}{marker}\n'
               f'{pad}  </div>\n'
               f'{pad}</div>\n')
    s = s.replace(row.group(0), new, 1)
open(path, "w").write(s)
PY
echo "Created $dir and added it to the $category category on the home page. Deploy with: scripts/deploy.sh"
