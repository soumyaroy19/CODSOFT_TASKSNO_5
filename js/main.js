(function () {
  "use strict";

  const INITIAL_VISIBLE = 4;
  const LOAD_MORE_STEP = 4;

  const state = {
    category: "All",
    tag: null,
    query: "",
    visibleCount: INITIAL_VISIBLE
  };

  /* ---------- Utilities ---------- */

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(dateStr) {
    const parsed = new Date(dateStr + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function getPostUrl(slug) {
    return "post.html?slug=" + encodeURIComponent(slug);
  }

  /* ---------- Global Chrome (Theme, Menu, Footer Year) ---------- */

  function initThemeToggle() {
    const toggleBtn = document.getElementById("themeToggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      if (nextTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("simplenote_theme", nextTheme);
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    if (!menuBtn || !mainNav) return;

    menuBtn.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setFooterYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ---------- Shared Card Builder ---------- */

  function createPostCardHtml(post, interactiveTags) {
    const url = getPostUrl(post.slug);
    const tagsHtml = post.tags
      .map(function (tag) {
        if (interactiveTags) {
          return `<button type="button" class="card-tag-btn" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`;
        }
        return `<a href="index.html?tag=${encodeURIComponent(tag)}#articles" class="card-tag-btn">#${escapeHtml(tag)}</a>`;
      })
      .join("");

    return `
      <article class="post-card">
        <a href="${url}" class="post-card-image-link">
          <img
            src="${escapeHtml(post.image)}"
            alt="${escapeHtml(post.imageAlt)}"
            class="post-card-image"
            loading="lazy"
          />
        </a>
        <div class="post-card-body">
          <div class="post-meta">
            <span class="category-badge">${escapeHtml(post.category)}</span>
            <span>${escapeHtml(formatDate(post.date))}</span>
            <span>&middot;</span>
            <span>${escapeHtml(post.readTime)}</span>
          </div>
          <h3 class="post-card-title">
            <a href="${url}">${escapeHtml(post.title)}</a>
          </h3>
          <p class="post-card-excerpt">${escapeHtml(post.excerpt)}</p>
          <div class="post-card-tags">${tagsHtml}</div>
        </div>
      </article>
    `;
  }

  /* ---------- Homepage Logic ---------- */

  function getFilteredPosts() {
    const q = state.query.trim().toLowerCase();

    return BLOG_POSTS.filter(function (post) {
      const matchesCategory = state.category === "All" || post.category === state.category;
      const matchesTag = !state.tag || post.tags.includes(state.tag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some(function (t) {
          return t.toLowerCase().includes(q);
        });

      return matchesCategory && matchesTag && matchesQuery;
    });
  }

  function renderFeaturedPosts() {
    const featuredGrid = document.getElementById("featuredGrid");
    if (!featuredGrid) return;

    const featured = BLOG_POSTS.filter(function (post) {
      return post.featured;
    });

    featuredGrid.innerHTML = featured
      .map(function (post) {
        return createPostCardHtml(post, true);
      })
      .join("");
  }

  function renderCategoryFilters() {
    const container = document.getElementById("categoryFilters");
    if (!container) return;

    const categories = ["All"].concat(
      Array.from(
        new Set(
          BLOG_POSTS.map(function (p) {
            return p.category;
          })
        )
      )
    );

    container.innerHTML = categories
      .map(function (cat) {
        const activeClass = state.category === cat ? " active" : "";
        return `<button type="button" class="pill-btn${activeClass}" data-category="${escapeHtml(cat)}" role="tab" aria-selected="${state.category === cat}">${escapeHtml(cat)}</button>`;
      })
      .join("");
  }

  function renderTagFilters() {
    const container = document.getElementById("tagFilters");
    if (!container) return;

    const tags = Array.from(
      new Set(
        BLOG_POSTS.reduce(function (acc, post) {
          return acc.concat(post.tags);
        }, [])
      )
    );

    container.innerHTML = tags
      .map(function (tag) {
        const activeClass = state.tag === tag ? " active" : "";
        return `<button type="button" class="tag-pill${activeClass}" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`;
      })
      .join("");
  }

  function renderArticlesList() {
    const postsGrid = document.getElementById("postsGrid");
    const resultsCount = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");
    const loadMoreWrap = document.getElementById("loadMoreWrap");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");

    if (!postsGrid) return;

    const filtered = getFilteredPosts();
    const visible = filtered.slice(0, state.visibleCount);

    const hasActiveFilter = state.category !== "All" || Boolean(state.tag) || state.query.trim() !== "";
    if (resetFiltersBtn) {
      resetFiltersBtn.classList.toggle("hidden", !hasActiveFilter);
    }

    if (filtered.length === 0) {
      postsGrid.innerHTML = "";
      if (emptyState) emptyState.classList.remove("hidden");
      if (loadMoreWrap) loadMoreWrap.classList.add("hidden");
      if (resultsCount) resultsCount.textContent = "Showing 0 articles";
      return;
    }

    if (emptyState) emptyState.classList.add("hidden");

    postsGrid.innerHTML = visible
      .map(function (post) {
        return createPostCardHtml(post, true);
      })
      .join("");

    if (resultsCount) {
      resultsCount.textContent = `Showing ${visible.length} of ${filtered.length} article${filtered.length === 1 ? "" : "s"}`;
    }

    const remaining = filtered.length - visible.length;
    if (loadMoreWrap && loadMoreBtn) {
      if (remaining > 0) {
        loadMoreWrap.classList.remove("hidden");
        loadMoreBtn.textContent = `Load More Articles (${remaining} remaining)`;
      } else {
        loadMoreWrap.classList.add("hidden");
      }
    }
  }

  function resetAllFilters() {
    state.category = "All";
    state.tag = null;
    state.query = "";
    state.visibleCount = INITIAL_VISIBLE;

    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    if (searchInput) searchInput.value = "";
    if (clearSearchBtn) clearSearchBtn.classList.add("hidden");

    renderCategoryFilters();
    renderTagFilters();
    renderArticlesList();
  }

  function initHomepage() {
    const postsGrid = document.getElementById("postsGrid");
    if (!postsGrid) return;

    // Pre-apply category or tag from URL query parameters
    const params = new URLSearchParams(window.location.search);
    const paramCategory = params.get("category");
    const paramTag = params.get("tag");
    if (paramCategory) state.category = paramCategory;
    if (paramTag) state.tag = paramTag;

    renderFeaturedPosts();
    renderCategoryFilters();
    renderTagFilters();
    renderArticlesList();

    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");

    if (searchInput) {
      searchInput.addEventListener("input", function (event) {
        state.query = event.target.value;
        state.visibleCount = INITIAL_VISIBLE;
        if (clearSearchBtn) {
          clearSearchBtn.classList.toggle("hidden", state.query.trim() === "");
        }
        renderArticlesList();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.query = "";
        state.visibleCount = INITIAL_VISIBLE;
        clearSearchBtn.classList.add("hidden");
        renderArticlesList();
        searchInput.focus();
      });
    }

    const categoryFilters = document.getElementById("categoryFilters");
    if (categoryFilters) {
      categoryFilters.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-category]");
        if (!btn) return;
        state.category = btn.getAttribute("data-category");
        state.visibleCount = INITIAL_VISIBLE;
        renderCategoryFilters();
        renderArticlesList();
      });
    }

    const tagFilters = document.getElementById("tagFilters");
    if (tagFilters) {
      tagFilters.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-tag]");
        if (!btn) return;
        const clickedTag = btn.getAttribute("data-tag");
        state.tag = state.tag === clickedTag ? null : clickedTag;
        state.visibleCount = INITIAL_VISIBLE;
        renderTagFilters();
        renderArticlesList();
      });
    }

    // Allow clicking tag chips inside cards (featured or grid)
    document.addEventListener("click", function (event) {
      const cardTagBtn = event.target.closest(".card-tag-btn[data-tag]");
      if (!cardTagBtn) return;
      state.tag = cardTagBtn.getAttribute("data-tag");
      state.visibleCount = INITIAL_VISIBLE;
      renderTagFilters();
      renderArticlesList();
      const articlesSection = document.getElementById("articles");
      if (articlesSection) {
        articlesSection.scrollIntoView({ behavior: "smooth" });
      }
    });

    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        state.visibleCount += LOAD_MORE_STEP;
        renderArticlesList();
      });
    }

    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    const emptyResetBtn = document.getElementById("emptyResetBtn");
    if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);
  }

  /* ---------- Article Detail Page Logic ---------- */

  function renderArticleBlocks(blocks) {
    return blocks
      .map(function (block) {
        if (block.type === "h2") {
          return `<h2>${escapeHtml(block.text)}</h2>`;
        }
        if (block.type === "blockquote") {
          return `<blockquote>${escapeHtml(block.text)}</blockquote>`;
        }
        if (block.type === "code") {
          return `<pre><code>${escapeHtml(block.text)}</code></pre>`;
        }
        if (block.type === "ul" && Array.isArray(block.items)) {
          const itemsHtml = block.items
            .map(function (item) {
              return `<li>${escapeHtml(item)}</li>`;
            })
            .join("");
          return `<ul>${itemsHtml}</ul>`;
        }
        return `<p>${escapeHtml(block.text)}</p>`;
      })
      .join("");
  }

  function setupShareButtons(post) {
    const shareUrl = window.location.href;
    const shareText = post.title;

    const copyBtn = document.getElementById("copyLinkBtn");
    const twitterLink = document.getElementById("shareTwitter");
    const linkedInLink = document.getElementById("shareLinkedIn");
    const emailLink = document.getElementById("shareEmail");

    if (twitterLink) {
      twitterLink.href =
        "https://twitter.com/intent/tweet?text=" +
        encodeURIComponent(shareText) +
        "&url=" +
        encodeURIComponent(shareUrl);
    }

    if (linkedInLink) {
      linkedInLink.href =
        "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(shareUrl);
    }

    if (emailLink) {
      emailLink.href =
        "mailto:?subject=" +
        encodeURIComponent(shareText) +
        "&body=" +
        encodeURIComponent("Thought you might enjoy this article: " + shareUrl);
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            copyBtn.textContent = "Copied!";
            setTimeout(function () {
              copyBtn.textContent = "Copy Link";
            }, 2000);
          });
        } else {
          copyBtn.textContent = "Link Ready";
        }
      });
    }
  }

  function getCommentsStorageKey(slug) {
    return "simplenote_comments_" + slug;
  }

  function loadComments(slug) {
    const key = getCommentsStorageKey(slug);
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }

    const defaults = [
      {
        author: "Elena Park",
        date: "2 days ago",
        body: "Clear, practical breakdown without extra fluff. Bookmarked for my next project."
      }
    ];
    localStorage.setItem(key, JSON.stringify(defaults));
    return defaults;
  }

  function renderComments(slug) {
    const listEl = document.getElementById("commentsList");
    const countEl = document.getElementById("commentCount");
    if (!listEl || !countEl) return;

    const comments = loadComments(slug);
    countEl.textContent = String(comments.length);

    if (comments.length === 0) {
      listEl.innerHTML = "<p class='section-note'>No comments yet. Be the first to share your thoughts.</p>";
      return;
    }

    listEl.innerHTML = comments
      .map(function (comment) {
        return `
          <div class="comment-item">
            <div class="comment-meta">
              <span class="comment-author">${escapeHtml(comment.author)}</span>
              <span class="comment-date">${escapeHtml(comment.date)}</span>
            </div>
            <p class="comment-text">${escapeHtml(comment.body)}</p>
          </div>
        `;
      })
      .join("");
  }

  function setupCommentsForm(slug) {
    const form = document.getElementById("commentForm");
    if (!form) return;

    renderComments(slug);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const authorInput = document.getElementById("commentAuthor");
      const bodyInput = document.getElementById("commentBody");
      const author = authorInput.value.trim();
      const body = bodyInput.value.trim();
      if (!author || !body) return;

      const comments = loadComments(slug);
      comments.unshift({
        author: author,
        date: "Just now",
        body: body
      });

      localStorage.setItem(getCommentsStorageKey(slug), JSON.stringify(comments));
      form.reset();
      renderComments(slug);
    });
  }

  function renderRelatedPosts(currentPost) {
    const relatedGrid = document.getElementById("relatedGrid");
    if (!relatedGrid) return;

    const scored = BLOG_POSTS.filter(function (post) {
      return post.slug !== currentPost.slug;
    })
      .map(function (post) {
        let score = 0;
        if (post.category === currentPost.category) score += 2;
        post.tags.forEach(function (tag) {
          if (currentPost.tags.includes(tag)) score += 1;
        });
        return { post: post, score: score };
      })
      .sort(function (a, b) {
        return b.score - a.score;
      })
      .slice(0, 3)
      .map(function (entry) {
        return entry.post;
      });

    relatedGrid.innerHTML = scored
      .map(function (post) {
        return createPostCardHtml(post, false);
      })
      .join("");
  }

  function initArticleDetailPage() {
    const container = document.getElementById("articleContainer");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const post = slug
      ? BLOG_POSTS.find(function (item) {
          return item.slug === slug;
        })
      : BLOG_POSTS[0];

    if (!post) {
      container.classList.add("hidden");
      const notFound = document.getElementById("articleNotFound");
      const shareBox = document.getElementById("shareBox");
      const commentsSection = document.getElementById("commentsSection");
      const relatedSection = document.getElementById("relatedSection");
      if (notFound) notFound.classList.remove("hidden");
      if (shareBox) shareBox.classList.add("hidden");
      if (commentsSection) commentsSection.classList.add("hidden");
      if (relatedSection) relatedSection.classList.add("hidden");
      return;
    }

    document.title = post.title + " — SimpleNote Blog";

    const tagsHtml = post.tags
      .map(function (tag) {
        return `<a href="index.html?tag=${encodeURIComponent(tag)}#articles" class="article-tag-link">#${escapeHtml(tag)}</a>`;
      })
      .join("");

    container.innerHTML = `
      <header class="article-header">
        <a href="index.html?category=${encodeURIComponent(post.category)}#articles" class="category-badge">
          ${escapeHtml(post.category)}
        </a>
        <h1 class="article-title">${escapeHtml(post.title)}</h1>
        <div class="article-byline">
          <span>By <strong>${escapeHtml(post.author)}</strong></span>
          <span>&middot;</span>
          <span>${escapeHtml(formatDate(post.date))}</span>
          <span>&middot;</span>
          <span>${escapeHtml(post.readTime)}</span>
        </div>
      </header>
      <img
        src="${escapeHtml(post.image)}"
        alt="${escapeHtml(post.imageAlt)}"
        class="article-cover"
      />
      <div class="article-body">
        ${renderArticleBlocks(post.content)}
      </div>
      <div class="article-tags">
        ${tagsHtml}
      </div>
    `;

    setupShareButtons(post);
    setupCommentsForm(post.slug);
    renderRelatedPosts(post);
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMobileMenu();
    setFooterYear();
    initHomepage();
    initArticleDetailPage();
  });
})();
