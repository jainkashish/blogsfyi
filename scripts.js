const blogs = [
    {
        id: 1,
        title: "The Cognitive Reasoning Loop: How Autonomous Agents Plan, Reflect, and Remember",
        category: "AI",
        date: "2026-03-10",
        excerpt: "Engineering the internal architecture that transforms passive language models into self-correcting intelligent systems.",
        content: ""
    },
    {
        id: 2,
        title: "Designing for Scale: Sharding Strategies for High-Throughput Metrics Systems",
        category: "Data",
        date: "2026-04-12",
        excerpt: "Architectural Blueprints for Handling Millions of Data Points Per Second",
        content: ""
    },
    {
        id: 4,
        title: "Introduction to Agentic AI and Its Design Patterns",
        category: "AI",
        date: "2026-03-24",
        excerpt: "Beyond Prompt Engineering: Crafting Autonomous Systems that Reason, Plan, and Execute",
        content: ""
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const blogGrid = document.getElementById('blogGrid');
    const categoryTabs = document.getElementById('categoryTabs');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const blogModal = document.getElementById('blogModal');
    const closeModal = document.getElementById('closeModal');
    const modalBody = document.getElementById('modalBody');

    function getBlogContentAndReadTime(blog) {
        const content = (window.blogContents && window.blogContents[blog.id]) || blog.content || "";
        const cleanText = content.replace(/<[^>]*>/g, ' ');
        const wordCount = cleanText.trim().split(/\s+/).filter(w => w.length > 0).length;
        const readTimeMins = Math.max(1, Math.ceil(wordCount / 200));
        return { content, readTimeMins };
    }

    function openBlog(id, updateUrl = true) {
        const blog = blogs.find(b => b.id === id);
        if (!blog) return;

        const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = new Date(blog.date).toLocaleDateString('en-US', dateOptions);
        const { content, readTimeMins } = getBlogContentAndReadTime(blog);

        modalBody.innerHTML = `
            <div class="article-container">
                <header class="article-header">
                    <h1>${blog.title}</h1>
                    <div class="author-meta">
                        <div class="avatar"></div>
                        <div class="author-info">
                            <div class="author-name">Kashish Jain</div>
                            <div class="read-time">${formattedDate} • ${readTimeMins} min read</div>
                        </div>
                    </div>
                </header>
                
                <div class="content-body">
                    ${content}
                </div>

                <footer class="references">
                    <p>This article is part of my engineering review. For more deep dives on distributed systems, AI architectures, and compiler internals, follow updates on <a href="https://blogsfyi.kjain.fyi" style="color: var(--accent-color); text-decoration: none; font-weight: 600;">blogsfyi.kjain.fyi</a>.</p>
                </footer>
            </div>
        `;

        blogModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        if (updateUrl) {
            window.history.pushState({ blogId: id }, "", "?blog=" + id);
        }
    }

    function closeBlogModal(updateUrl = true) {
        blogModal.classList.remove('active');
        document.body.style.overflow = '';
        if (updateUrl) {
            window.history.pushState({}, "", window.location.pathname);
        }
    }

    closeModal.addEventListener('click', () => closeBlogModal(true));
    blogModal.addEventListener('click', (e) => {
        if (e.target === blogModal) closeBlogModal(true);
    });

    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.blogId) {
            openBlog(e.state.blogId, false);
        } else {
            closeBlogModal(false);
        }
    });

    function renderBlogs(filter = 'all') {
        blogGrid.innerHTML = '';

        const filteredBlogs = filter === 'all'
            ? blogs
            : blogs.filter(blog => blog.category === filter);

        // Sort by date descending
        const sortedBlogs = [...filteredBlogs].sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedBlogs.forEach((blog, index) => {
            const card = document.createElement('div');
            card.className = 'blog-card';

            const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDate = new Date(blog.date).toLocaleDateString('en-US', dateOptions);
            const { readTimeMins } = getBlogContentAndReadTime(blog);

            card.innerHTML = `
                <div class="card-content">
                    <span class="card-tag" style="color: #1a8917; font-weight: 700; font-size: 0.8rem; margin-bottom: 0.5rem; display: block;">${blog.category}</span>
                    <h3>${blog.title}</h3>
                    <p class="card-excerpt">${blog.excerpt}</p>
                    <div class="card-footer">
                        <span>${formattedDate}</span>
                        <span>•</span>
                        <span>${readTimeMins} min read</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openBlog(blog.id));
            blogGrid.appendChild(card);
        });
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderBlogs(btn.getAttribute('data-category'));
        });
    });

    renderBlogs();

    // Check for query parameters on load to open direct link
    const urlParams = new URLSearchParams(window.location.search);
    const blogId = parseInt(urlParams.get('blog'));
    if (blogId) {
        openBlog(blogId, false);
        window.history.replaceState({ blogId: blogId }, "", "?blog=" + blogId);
    }
});
