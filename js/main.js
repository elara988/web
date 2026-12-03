/* ===========================================================
   华夏雅韵 · 中国传统文化网 —— 交互脚本（原生 JavaScript）
   功能：移动端导航、滚动入场、标签页、图片弹窗、
        表单校验、回到顶部、背景音乐控制
   =========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- 1. 移动端导航展开/收起 ---------- */
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            nav.classList.toggle("open");
        });
        // 点击链接后自动收起
        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("open");
            });
        });
    }

    /* ---------- 2. 当前页面导航高亮 ---------- */
    var current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a").forEach(function (link) {
        var target = link.getAttribute("href").split("/").pop();
        if (target === current) {
            link.classList.add("active");
        }
    });

    /* ---------- 3. 滚动入场动画 ---------- */
    var revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealItems.forEach(function (item) { observer.observe(item); });
    } else {
        revealItems.forEach(function (item) { item.classList.add("visible"); });
    }

    /* ---------- 4. 回到顶部 ---------- */
    var backTop = document.getElementById("backTop");
    if (backTop) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 420) {
                backTop.classList.add("show");
            } else {
                backTop.classList.remove("show");
            }
        });
        backTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---------- 5. 标签页切换 ---------- */
    var tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var group = btn.closest(".tab-group");
            if (!group) return;
            group.querySelectorAll(".tab-btn").forEach(function (b) {
                b.classList.remove("active");
            });
            group.querySelectorAll(".tab-panel").forEach(function (p) {
                p.classList.remove("active");
            });
            btn.classList.add("active");
            var panel = document.getElementById(btn.dataset.panel);
            if (panel) panel.classList.add("active");
        });
    });

    /* ---------- 6. 图片点击放大弹窗 ---------- */
    var modal = document.getElementById("imageModal");
    var modalImg = document.getElementById("modalImage");
    if (modal && modalImg) {
        document.querySelectorAll(".gallery figure").forEach(function (figure) {
            figure.addEventListener("click", function () {
                var img = figure.querySelector("img");
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modal.classList.add("open");
            });
        });
        modal.addEventListener("click", function () {
            modal.classList.remove("open");
        });
        var closeBtn = document.getElementById("modalClose");
        if (closeBtn) {
            closeBtn.addEventListener("click", function () {
                modal.classList.remove("open");
            });
        }
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") modal.classList.remove("open");
        });
    }

    /* ---------- 7. 表单校验（前端演示，不提交真实数据） ---------- */
    var form = document.getElementById("messageForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var msg = document.getElementById("formMsg");
            var name = form.elements["name"].value.trim();
            var email = form.elements["email"].value.trim();
            var content = form.elements["content"].value.trim();
            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (!name) {
                msg.textContent = "请填写您的称呼。";
                return;
            }
            if (!emailOk) {
                msg.textContent = "请填写有效的邮箱地址。";
                return;
            }
            if (content.length < 5) {
                msg.textContent = "留言内容至少需要 5 个字。";
                return;
            }
            msg.style.color = "#2e7d4f";
            msg.textContent = "留言已收到，感谢您的关注！（演示页面，信息未实际发送）";
            form.reset();
        });
    }

    /* ---------- 8. 背景音乐播放/暂停 ---------- */
    var musicBtn = document.getElementById("musicToggle");
    var audio = document.getElementById("bgAudio");
    if (musicBtn && audio) {
        musicBtn.addEventListener("click", function () {
            if (audio.paused) {
                audio.play();
                musicBtn.textContent = "⏸ 暂停古韵";
            } else {
                audio.pause();
                musicBtn.textContent = "▶ 聆听古韵";
            }
        });
    }
});
