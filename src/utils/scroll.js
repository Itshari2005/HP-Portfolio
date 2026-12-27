export const NAVBAR_OFFSET = 100;

const getScrollBehavior = () => {
  return "instant";
};

export const scrollToSection = (href) => {
  const section = document.getElementById(href.replace(/^#/, ""));

  if (!section) return false;

  const targetPosition =
    section.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;

  window.scrollTo({
    top: Math.max(0, targetPosition),
    behavior: getScrollBehavior(),
  });

  return true;
};

export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: getScrollBehavior(),
  });
};

export const handleAnchorNavigation = (event, href) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return false;
  }

  if (!document.getElementById(href.replace(/^#/, ""))) {
    return false;
  }

  event.preventDefault();

  return scrollToSection(href);
};
