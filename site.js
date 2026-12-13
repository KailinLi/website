(function () {
  const publications = window.PUBLICATIONS || [];
  const authorProfiles = window.AUTHOR_PROFILES || {};
  const galleryManifest = window.PUBLICATION_GALLERY || {};
  const gallery = document.getElementById("publication-gallery");
  const list = document.getElementById("publications-list");
  const emailHolder = document.getElementById("email-link");

  const palette = document.getElementById("dark-palette");
  const toggle = document.getElementById("appearance-toggle");
  if (palette && toggle) {
    const systemQuery = palette.media;
    const system = window.matchMedia(systemQuery);
    const isDark = () => palette.media === systemQuery ? system.matches : palette.media === "screen";
    const updateLabel = () => {
      const action = isDark() ? "Switch to light mode" : "Switch to dark mode";
      toggle.title = action;
      toggle.setAttribute("aria-label", action);
    };
    toggle.addEventListener("click", () => {
      palette.media = isDark() ? "not all" : "screen";
      updateLabel();
    });
    system.addEventListener("change", updateLabel);
    updateLabel();
    toggle.hidden = false;
  }

  if (emailHolder) {
    const encodedEmail = [73, 76, 78, 68, 76, 73, 76, 75, 86, 79, 81, 80, 101, 66, 72, 68, 76, 73, 11, 70, 74, 72];
    const emailKey = 37;
    const decodeEmail = () => String.fromCharCode(...encodedEmail.map((code) => code ^ emailKey));
    const link = document.createElement("a");
    let emailHref = "";

    const activateEmail = () => {
      if (!emailHref) {
        emailHref = `mailto:${decodeEmail()}`;
        link.href = emailHref;
      }
    };

    link.href = "#email-link";
    link.textContent = "Email";
    link.rel = "nofollow";
    link.setAttribute("aria-label", "Email Kailin Li");

    ["mouseenter", "focus", "touchstart", "mousedown"].forEach((eventName) => {
      link.addEventListener(eventName, activateEmail, { once: true });
    });

    link.addEventListener("click", activateEmail);
    emailHolder.appendChild(link);
  }

  if (!list) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const viewer = document.getElementById("media-viewer");
  const canExpand = typeof viewer?.showModal === "function";

  // The short final section cannot scroll all the way to the top of the viewport.
  const navLinks = Array.from(document.querySelectorAll(".top-nav a[href^='#']"));
  const sections = navLinks.map(link => document.querySelector(link.hash));
  let currentSection;
  const markSection = () => {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const threshold = Math.max(96, window.innerHeight * .25);
    let active = navLinks[0];
    sections.forEach((section, i) => {
      if (atEnd || section.getBoundingClientRect().top <= threshold) active = navLinks[i];
    });
    if (currentSection === active) return;
    currentSection?.removeAttribute("aria-current");
    active.setAttribute("aria-current", "location");
    currentSection = active;
  };

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const ratioToNumber = (ratio) => {
    if (!ratio) {
      return 16 / 9;
    }

    const parts = String(ratio).split("/").map((part) => Number.parseFloat(part.trim()));
    if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
      return parts[0] / parts[1];
    }

    const numeric = Number.parseFloat(ratio);
    return Number.isFinite(numeric) && numeric > 0 ? numeric : 16 / 9;
  };

  const htmlToText = (html) => {
    const template = document.createElement("template");
    template.innerHTML = html || "";
    return (template.content.textContent || "").replace(/\s+/g, " ").trim();
  };

  const sameUrl = (source, url) => {
    try {
      return new URL(source, document.baseURI).href === url;
    } catch (error) {
      return source === url;
    }
  };

  const getAuthorRole = (publication) => publication.authorRole || "other";

  const renderAuthors = (publication) => {
    const row = document.createElement("div");
    row.className = "paper-authors";
    publication.authors.forEach((credit, index) => {
      const markers = credit.match(/[*†‡]+$/)?.[0] || "";
      const name = credit.slice(0, credit.length - markers.length);
      const overrides = publication.profileOverrides || {};
      const url = Object.hasOwn(overrides, name) ? overrides[name] : authorProfiles[name];
      const group = document.createElement("span");
      group.className = "paper-author";
      const person = document.createElement(name === "Kailin Li" ? "strong" : url ? "a" : "span");
      person.textContent = name;
      if (person.tagName === "A") person.href = url;
      group.append(person);
      if (markers) {
        const mark = document.createElement("sup");
        mark.textContent = markers;
        const explanation = Array.from(markers, symbol => publication.markerTitles?.[symbol])
          .filter(Boolean).join("; ");
        if (explanation) mark.title = explanation;
        group.append(mark);
      }
      if (index < publication.authors.length - 1) group.append(",");
      row.append(group, " ");
    });
    return row;
  };

  const distinctions = ["Oral", "Highlight", "Spotlight"];
  const getDistinction = (publication, venue) => distinctions.find((label) =>
    (publication.roles || []).includes(label.toLowerCase()) || new RegExp(`\\b${label}\\b`, "i").test(venue)
  );
  const getPublicationTone = (publication) => publication.tone
    || getDistinction(publication, htmlToText(publication.venueHtml))?.toLowerCase()
    || getAuthorRole(publication);

  const galleryBadge = (publication) => {
    const venue = htmlToText(publication.venueHtml);
    const match = venue.match(/^([A-Z\d][A-Z\d.-]*),\s*((?:19|20)\d{2})\b/i);
    if (!match || /\b(arxiv|preprint|submitted|under review|in review)\b/i.test(venue)) {
      return null;
    }
    const [, name, year] = match;
    return {
      short: name === "TPAMI" ? name : name + year.slice(-2),
      full: `${name} ${year}`,
      distinction: getDistinction(publication, venue),
      role: getAuthorRole(publication)
    };
  };

  const mediaLayer = (source, className, type) => {
    if (!source) {
      return "";
    }

    if (type === "video") {
      return `
        <video class="media-layer ${className}" data-src="${source}" muted loop playsinline preload="none" aria-hidden="true"></video>
      `;
    }

    return `<img class="media-layer ${className}" src="${source}" alt="" loading="lazy" decoding="async">`;
  };

  const renderMedia = (media, id) => {
    if (!media || (!media.image && !media.video && !media.hoverImage)) {
      return "";
    }

    const sourceRatio = ratioToNumber(media.ratio || "16 / 9");
    const ratio = media.listRatio || `${clamp(sourceRatio, 1.35, 2.05)} / 1`;
    const fit = media.listFit || media.fit || "contain";
    const base = mediaLayer(media.image, "media-base", "image");
    const hover = media.video
      ? mediaLayer(media.video, "media-hover", "video")
      : mediaLayer(media.hoverImage, "media-hover", "image");
    const frameClasses = ["paper-media-frame"];

    if (media.video || media.hoverImage) {
      frameClasses.push("has-hover-media");
    }

    if (media.video) {
      frameClasses.push("has-video-media");
    }

    const expand = canExpand && media.image ? `
      <button class="expand-media" type="button" aria-haspopup="dialog" aria-label="Enlarge figure"
        aria-describedby="title-${id}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><title>Enlarge figure</title><path d="M15 3h6v6m0-6-7 7M3 21l7-7M9 21H3v-6"/></svg>
      </button>` : "";
    return `
      <div class="${frameClasses.join(" ")}" style="--media-ratio: ${ratio}; --media-fit: ${fit}">
        ${base}
        ${hover}
        ${expand}
      </div>
    `;
  };

  const galleryItems = publications.map((publication, index) => {
    const media = publication.media || {};
    const fallbackSrc = media.gallerySource || media.image || media.hoverImage;
    const generatedMedia = publication.id ? galleryManifest[publication.id] : null;
    const usesGeneratedSrc = !media.galleryImage && generatedMedia && generatedMedia.src;
    const src = media.galleryImage
      || (usesGeneratedSrc && generatedMedia.src)
      || fallbackSrc;

    if (!src) {
      return null;
    }

    const generatedRatio = usesGeneratedSrc && generatedMedia.width && generatedMedia.height
      ? generatedMedia.width / generatedMedia.height
      : null;
    const explicitGalleryRatio = media.galleryRatio ? ratioToNumber(media.galleryRatio) : null;

    return {
      id: publication.id,
      href: `#publication-${publication.id}`,
      src,
      fallbackSrc,
      index,
      title: htmlToText(publication.titleHtml),
      badge: galleryBadge(publication),
      tone: getPublicationTone(publication),
      maxRowShare: media.galleryMaxRowShare,
      ratio: explicitGalleryRatio || generatedRatio || ratioToNumber(media.ratio || media.listRatio)
    };
  }).filter(Boolean);

  const splitGalleryRows = (items, availableWidth, gap, options) => {
    const count = items.length;
    if (count === 0) {
      return [];
    }

    const minItems = Math.min(options.minItems, count);
    const maxItems = Math.min(options.maxItems, count);
    const dp = Array.from({ length: count + 1 }, () => null);
    dp[0] = { cost: 0, rows: [] };

    for (let start = 0; start < count; start += 1) {
      if (!dp[start]) {
        continue;
      }

      for (let rowCount = minItems; rowCount <= maxItems; rowCount += 1) {
        const end = start + rowCount;
        if (end > count) {
          break;
        }

        const remaining = count - end;
        if (remaining > 0 && remaining < minItems) {
          continue;
        }

        const rowItems = items.slice(start, end);
        const ratioSum = rowItems.reduce((sum, item) => sum + item.ratio, 0) || rowItems.length;
        const rowWidth = availableWidth - gap * (rowItems.length - 1);
        const rowHeight = Math.max(1, rowWidth / ratioSum);
        const targetDelta = rowHeight - options.targetHeight;
        let cost = targetDelta * targetDelta;

        // An editorial width preference can favor a denser row without cropping any image.
        for (const item of rowItems) {
          if (item.maxRowShare) {
            const excess = Math.max(0, item.ratio * rowHeight - item.maxRowShare * availableWidth);
            cost += 4 * excess * excess;
          }
        }

        if (rowHeight < options.minHeight) {
          cost += Math.pow(options.minHeight - rowHeight, 2) * 4;
        }

        if (rowHeight > options.maxHeight) {
          cost += Math.pow(rowHeight - options.maxHeight, 2) * 4;
        }

        if (rowItems.length === 1 && count > 1) {
          cost += 20000;
        }

        const nextCost = dp[start].cost + cost;
        if (!dp[end] || nextCost < dp[end].cost) {
          dp[end] = {
            cost: nextCost,
            rows: dp[start].rows.concat([rowItems])
          };
        }
      }
    }

    if (dp[count]) {
      return dp[count].rows;
    }

    const fallbackRows = [];
    for (let index = 0; index < count; index += maxItems) {
      fallbackRows.push(items.slice(index, index + maxItems));
    }
    return fallbackRows;
  };

  let lastGalleryWidth = 0;
  const renderGallery = (items) => {
    if (!gallery || !items.length) {
      return;
    }

    const galleryWidth = Math.max(1, gallery.clientWidth);
    if (galleryWidth === lastGalleryWidth) return;
    lastGalleryWidth = galleryWidth;
    const focusedTile = gallery.contains(document.activeElement) ? document.activeElement.hash : null;
    const style = window.getComputedStyle(gallery);
    const gap = Number.parseFloat(style.getPropertyValue("--gallery-gap")) || 4;
    const isCompact = galleryWidth < 640;
    const options = {
      minItems: isCompact ? 2 : 3,
      maxItems: isCompact ? 3 : 5,
      targetHeight: clamp(galleryWidth / (isCompact ? 3.1 : 5.7), isCompact ? 118 : 128, isCompact ? 168 : 188),
      minHeight: isCompact ? 96 : 108,
      maxHeight: isCompact ? 184 : 210
    };
    const rows = splitGalleryRows(items, galleryWidth, gap, options);

    gallery.innerHTML = "";
    gallery.setAttribute("aria-busy", "true");

    rows.forEach((row, rowIndex) => {
      const rowElement = document.createElement("div");
      rowElement.className = "gallery-row";
      rowElement.style.setProperty("--reveal-delay", Math.min(rowIndex, 3) * 45 + "ms");

      const ratioSum = row.reduce((sum, item) => sum + item.ratio, 0) || row.length;
      const availableRowWidth = galleryWidth - gap * (row.length - 1);
      const rowHeight = Math.max(1, availableRowWidth / ratioSum);
      rowElement.style.height = `${rowHeight}px`;

      let usedWidth = 0;
      row.forEach((item, index) => {
        const width = index === row.length - 1
          ? Math.max(1, availableRowWidth - usedWidth)
          : item.ratio * rowHeight;
        usedWidth += width;

        const link = document.createElement("a");
        link.className = `gallery-tile tone-${item.tone} is-loading`;
        link.href = item.href;
        link.style.width = `${width}px`;
        const badge = item.badge;
        if (badge) {
          const roleNames = { first: "First or co-first author", corresponding: "Corresponding author", other: "Co-author" };
          const details = [badge.full, badge.distinction, roleNames[badge.role]].filter(Boolean).join(", ");
          link.setAttribute("aria-label", `${item.title}. ${details}`);
          link.title = details;
          const tag = document.createElement("span");
          tag.className = `gallery-badge role-${badge.role}`;
          tag.textContent = badge.short;
          if (badge.distinction) {
            const honor = document.createElement("span");
            honor.className = `badge-honor honor-${badge.distinction.toLowerCase()}`;
            honor.textContent = badge.distinction;
            tag.append(" ", honor);
          }
          link.appendChild(tag);
        } else {
          link.setAttribute("aria-label", item.title);
        }

        const image = document.createElement("img");
        image.alt = item.title;
        image.loading = "lazy";
        image.decoding = "async";
        image.sizes = "(max-width: 640px) 46vw, 24vw";

        image.addEventListener("load", () => {
          link.classList.remove("is-loading");
          link.classList.add("is-loaded");
        }, { once: true });

        image.addEventListener("error", () => {
          if (
            !image.dataset.fallbackTried
            && item.fallbackSrc
            && !sameUrl(item.fallbackSrc, image.currentSrc || image.src)
          ) {
            image.dataset.fallbackTried = "true";
            image.src = item.fallbackSrc;
            return;
          }

          link.classList.remove("is-loading");
          link.classList.add("is-loaded", "has-image-error");
        });

        image.src = item.src;

        const label = document.createElement("span");
        label.className = "gallery-title";
        label.textContent = width < 240 || rowHeight < 125 ? item.title.split(":")[0] : item.title;

        link.append(image, label);
        rowElement.appendChild(link);
      });

      gallery.appendChild(rowElement);
    });

    gallery.setAttribute("aria-busy", "false");
    if (focusedTile) {
      Array.from(gallery.querySelectorAll(".gallery-tile")).find(tile => tile.hash === focusedTile)
        ?.focus({ preventScroll: true });
    }
  };

  if (gallery && galleryItems.length) {
    let galleryFrame = 0;
    const scheduleGalleryRender = () => {
      window.cancelAnimationFrame(galleryFrame);
      galleryFrame = window.requestAnimationFrame(() => renderGallery(galleryItems));
    };

    renderGallery(galleryItems);

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(scheduleGalleryRender);
      observer.observe(gallery);
    } else {
      window.addEventListener("resize", scheduleGalleryRender);
    }
  }

  publications.forEach((publication, index) => {
    const article = document.createElement("article");
    article.className = "publication-card";
    article.id = `publication-${publication.id}`;
    article.dataset.publication = publication.id;
    article.classList.add(`tone-${getPublicationTone(publication)}`);

    if (index < 2) {
      article.classList.add("is-featured");
    }

    if ((publication.venueHtml || "").includes("Oral Presentation")) {
      article.classList.add("has-award");
    }

    const rows = [
      getAuthorRole(publication) !== "other" && publication.noteHtml && `<div class="paper-note">${publication.noteHtml}</div>`,
      publication.venueHtml && `<div class="paper-venue">${publication.venueHtml}</div>`,
      publication.linksHtml && `<div class="paper-links">${publication.linksHtml}</div>`
    ].filter(Boolean).join("");

    article.innerHTML = `
      <div class="paper-media">
        ${renderMedia(publication.media, publication.id)}
      </div>
      <div class="paper-content">
        <h3 class="paper-title" id="title-${publication.id}">
          ${publication.titleHref ? `<a href="${publication.titleHref}">${publication.titleHtml}</a>` : publication.titleHtml}
        </h3>
        <div class="paper-meta">
          ${rows}
        </div>
        <p class="paper-abstract">${publication.abstractHtml || ""}</p>
      </div>
    `;

    article.querySelector(".paper-meta").prepend(renderAuthors(publication));
    list.appendChild(article);
  });

  markSection();
  window.addEventListener("scroll", markSection, { passive: true });
  window.addEventListener("resize", markSection);

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const entrances = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.replace("reveal-pending", "reveal-enter");
          observer.unobserve(target);
        }
      }
    }, { rootMargin: "0px 0px -12px 0px" });
    const elements = document.querySelectorAll(
      ".profile-figure, .hero h1, .bio > p, .contact-links, .section-heading, .gallery-row, .paper-media, .paper-content, .misc-grid > p"
    );
    for (const element of elements) {
      element.classList.add("reveal-pending");
      entrances.observe(element);
    }
  }

  // Keep posters visible until playback starts. Hidden previews never need to autoplay.
  const videos = list.querySelectorAll("video[data-src]");
  const touchBrowsing = window.matchMedia("(hover: none)");
  const inView = new Set();
  const pending = new Map();
  const syncPreview = (video) => {
    const card = video.closest(".publication-card");
    const wanted = !viewer?.open && !reducedMotion.matches && !document.hidden && inView.has(video)
      && (touchBrowsing.matches || card.matches(":hover, :focus-within"));
    if (!wanted) {
      clearTimeout(pending.get(video));
      pending.delete(video);
      video.pause();
      video.classList.remove("is-playing");
    } else if (video.paused && !video.error && !pending.has(video)) {
      // Skip the cards that pass the pointer during a long gallery jump.
      pending.set(video, setTimeout(() => {
        pending.delete(video);
        if (!video.hasAttribute("src")) video.src = video.dataset.src;
        video.play().catch(() => {}); // Autoplay restrictions leave the poster in place.
      }, video.hasAttribute("src") ? 0 : 200));
    }
  };
  const visibility = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.35) inView.add(target);
      else inView.delete(target);
      syncPreview(target);
    }
  }, { threshold: [0.35] }) : null;

  for (const video of videos) {
    const card = video.closest(".publication-card");
    if (visibility) visibility.observe(video);
    else if (!touchBrowsing.matches) inView.add(video);
    for (const event of ["pointerenter", "pointerleave", "focusin", "focusout"]) {
      card.addEventListener(event, () => queueMicrotask(() => syncPreview(video)));
    }
    video.addEventListener("playing", () => video.classList.toggle("is-playing", !video.paused));
    video.addEventListener("error", () => video.classList.remove("is-playing"));
  }
  const refreshPreviews = () => videos.forEach(syncPreview);
  document.addEventListener("visibilitychange", refreshPreviews);
  reducedMotion.addEventListener("change", refreshPreviews);
  touchBrowsing.addEventListener("change", refreshPreviews);

  if (canExpand) {
    const stage = viewer.querySelector(".viewer-stage");
    const title = viewer.querySelector("#viewer-title");
    const switchMedia = viewer.querySelector("#viewer-toggle");
    let media;
    let alternate = false;

    const showMedia = (useAlternate) => {
      alternate = useAlternate;
      stage.querySelector("video")?.pause();
      switchMedia.hidden = !(media.video || media.hoverImage);
      switchMedia.dataset.icon = alternate ? "image" : media.video ? "play" : "images";
      switchMedia.title = alternate ? "Show original figure" : media.video ? "Play video" : "Show alternate figure";
      switchMedia.setAttribute("aria-label", switchMedia.title);
      if (alternate && media.video) {
        const player = document.createElement("video");
        player.src = media.video;
        player.controls = player.playsInline = player.muted = true;
        player.setAttribute("aria-label", title.textContent);
        stage.replaceChildren(player);
        player.play().catch(() => {}); // Native controls remain available.
        return;
      }

      const image = new Image();
      image.src = alternate ? media.hoverImage : media.image;
      image.alt = title.textContent;
      const zoom = document.createElement("button");
      zoom.type = "button";
      zoom.setAttribute("aria-label", "Zoom in");
      zoom.append(image);
      zoom.addEventListener("click", event => {
        const rect = image.getBoundingClientRect();
        const enlarged = zoom.classList.toggle("is-zoomed");
        zoom.setAttribute("aria-label", enlarged ? "Zoom out" : "Zoom in");
        if (!enlarged) return;
        // Keep the selected part of a dense figure in view, including on narrow screens.
        const x = event.detail ? (event.clientX - rect.left) / rect.width : .5;
        const y = event.detail ? (event.clientY - rect.top) / rect.height : .5;
        stage.scrollLeft = x * image.width - stage.clientWidth / 2;
        stage.scrollTop = y * image.height - stage.clientHeight / 2;
      });
      stage.replaceChildren(zoom);
    };

    list.addEventListener("click", event => {
      const opener = event.target.closest(".expand-media");
      if (!opener) return;
      const card = opener.closest(".publication-card");
      media = publications.find(p => p.id === card.dataset.publication).media;
      title.textContent = card.querySelector(".paper-title").textContent.trim();
      showMedia(false);
      viewer.showModal();
      refreshPreviews();
      if (!reducedMotion.matches && viewer.animate) {
        const from = opener.getBoundingClientRect();
        const to = viewer.getBoundingClientRect();
        const x = from.left + from.width / 2 - (to.left + to.width / 2);
        const y = from.top + from.height / 2 - (to.top + to.height / 2);
        viewer.animate([
          { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})`, opacity: .35 },
          { transform: "none", opacity: 1 }
        ], { duration: 320, easing: "cubic-bezier(.2,.75,.2,1)" });
      }
    });
    switchMedia.addEventListener("click", () => showMedia(!alternate));
    viewer.querySelector("#viewer-close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", () => {
      stage.querySelector("video")?.pause();
      stage.replaceChildren();
      refreshPreviews();
    });
  }
})();
