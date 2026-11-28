// Offline checks; pass --missing to list collaborators still needing a verified profile.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const window = {};
for (const file of ["site-data.js", "site-gallery.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), { window }, { filename: file });
}
const { PUBLICATIONS: papers, PUBLICATION_GALLERY: thumbnails, AUTHOR_PROFILES: profiles } = window;
const names = new Set();
const ids = new Set();
let linked = 0;
let credits = 0;
const checkUrl = (url) => assert(/^https?:$/.test(new URL(url).protocol), url);
for (const url of Object.values(profiles)) checkUrl(url);
for (const paper of papers) {
  const { id, authors, profileOverrides = {}, media, titleHref, linksHtml } = paper;
  assert(/^[a-z0-9-]+$/.test(id) && !ids.has(id), id);
  ids.add(id);
  assert(["first", "corresponding", "other"].includes(paper.authorRole), id);
  checkUrl(titleHref);
  for (const [, href] of linksHtml.matchAll(/href="([^"]*)"/g)) {
    if (/^(?:images|data)\//.test(href)) assert(fs.existsSync(path.join(root, href)), id + ": " + href);
    else checkUrl(href);
  }
  const byline = authors.map(credit => credit.replace(/[*†‡]+$/, ""));
  assert(byline.includes("Kailin Li") && new Set(byline).size === authors.length, id);
  const missing = [];
  for (const name of byline) {
    assert(name.length && name.trim() === name && !/[,<>*†‡]/.test(name), id + ": " + name);
    names.add(name);
    if (name === "Kailin Li") continue;
    credits++;
    const url = Object.hasOwn(profileOverrides, name) ? profileOverrides[name] : profiles[name];
    if (url) { checkUrl(url); linked++; } else missing.push(name);
  }
  for (const name of Object.keys(profileOverrides)) assert(byline.includes(name), id + ": " + name);
  if (process.argv.includes("--missing") && missing.length) console.log(id + ": " + missing.join(", "));
  const thumb = thumbnails[id];
  assert(thumb?.width > 0 && thumb.height > 0, id + ": missing thumbnail dimensions");
  for (const asset of [media.image, media.hoverImage, media.video, media.gallerySource, media.galleryImage, thumb.src]) {
    if (asset && !/^https?:/.test(asset)) assert(fs.existsSync(path.join(root, asset)), id + ": " + asset);
  }
}
for (const name of Object.keys(profiles)) assert(names.has(name), "Unused profile: " + name);
for (const id of Object.keys(thumbnails)) assert(ids.has(id), "Unused thumbnail: " + id);
console.log(papers.length + " papers; " + Object.keys(profiles).length + " profiles; " + linked + "/" + credits + " co-author credits linked.");
