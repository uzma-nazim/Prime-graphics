# Redirect list (old URL → new URL)

The old site had only three URLs. All three keep the same address, so **no ranking is lost and no redirect is needed** for them.

| Old URL | New URL | Status |
|---|---|---|
| / | / | unchanged (200) |
| /embroidery-patch | /embroidery-patch | unchanged (200) |
| /services | /services | unchanged (200) |
| /#gallery, /#testimonials, /#packages, /#contact | same anchors on the new home page | unchanged |
| /services#digitize, #vector, #engraving | same anchors on /services | unchanged |
| theprimegraphics.com (no www) | https://www.theprimegraphics.com | 301 (set in Vercel → Domains) |
| http://… | https://… | 301 (automatic on Vercel) |

Safety redirects for guessed URLs (single 301 hop, in `next.config.mjs`):

| From | To |
|---|---|
| /home | / |
| /custom-patches | /embroidery-patch |
| /contact-us | /contact |
| /digitizing | /embroidery-digitizing |
| /vector-art | /vector-art-services |
