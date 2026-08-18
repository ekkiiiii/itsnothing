(function () {
  "use strict";

  function initPortfolioTabs() {
    var root = document.querySelector(".post--portfolio");
    var content = root && root.querySelector(".post-content > div");
    var tabs = root ? Array.from(root.querySelectorAll(".portfolio-tabs [role='tab']")) : [];

    if (!root || !content || tabs.length !== 3) {
      return;
    }

    var headings = Array.from(content.children).filter(function (element) {
      return element.tagName === "H2";
    });

    if (headings.length < 3) {
      return;
    }

    var lastHeading = headings[headings.length - 1];
    var starts = [headings[0], headings[1], lastHeading];
    var panels = [];

    Array.from(content.children).filter(function (element) {
      return element.tagName === "HR";
    }).forEach(function (element) {
      element.remove();
    });

    starts.forEach(function (start, index) {
      var end = index === 0 ? headings[1] : index === 1 ? lastHeading : null;
      var tab = tabs[index];
      var panel = document.createElement("section");

      panel.className = "portfolio-tab-panel";
      panel.id = tab.getAttribute("aria-controls") || "portfolio-panel-" + index;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
      panel.hidden = index !== 0;
      content.insertBefore(panel, start);

      var node = start;
      while (node && node !== end) {
        var next = node.nextElementSibling;
        panel.appendChild(node);
        node = next;
      }

      Array.from(panel.children).filter(function (element) {
        return element.tagName === "H2" && element.textContent.trim() === "";
      }).forEach(function (element) {
        element.remove();
      });

      var panelHeading = panel.querySelector(":scope > h2");
      if (panelHeading) {
        panelHeading.hidden = true;
        panelHeading.setAttribute("aria-hidden", "true");
      }

      Array.from(panel.children).filter(function (element) {
        return element.tagName === "H2" && element !== panelHeading;
      }).forEach(function (element) {
        var subheading = document.createElement("h3");
        Array.from(element.attributes).forEach(function (attribute) {
          subheading.setAttribute(attribute.name, attribute.value);
        });
        subheading.className = "portfolio-tab-panel__subheading";
        subheading.innerHTML = element.innerHTML;
        element.replaceWith(subheading);
      });

      panels.push(panel);
    });

    function activate(index, updateHash) {
      tabs.forEach(function (tab, tabIndex) {
        var isActive = tabIndex === index;
        tab.setAttribute("aria-selected", String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });

      panels.forEach(function (panel, panelIndex) {
        panel.hidden = panelIndex !== index;
      });

      if (updateHash) {
        window.history.replaceState(null, "", "#" + tabs[index].dataset.portfolioSection);
      }
    }

    function indexForHash() {
      var hash = window.location.hash.slice(1);
      return tabs.findIndex(function (tab) {
        return tab.dataset.portfolioSection === hash;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(index, true);
      });

      tab.addEventListener("keydown", function (event) {
        var nextIndex = index;

        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        } else {
          return;
        }

        event.preventDefault();
        activate(nextIndex, true);
        tabs[nextIndex].focus();
      });
    });

    window.addEventListener("hashchange", function () {
      var hashIndex = indexForHash();
      if (hashIndex >= 0) {
        activate(hashIndex, false);
      }
    });

    var initialIndex = indexForHash();
    activate(initialIndex >= 0 ? initialIndex : 0, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolioTabs);
  } else {
    initPortfolioTabs();
  }
})();
