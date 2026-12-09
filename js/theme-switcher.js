(function() {
  const root = document.documentElement;
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)');
  const darkHighlight = document.getElementById('dark-highlight');

  function setTheme(theme) {
    root.dataset.theme = theme;
    darkHighlight.media = theme === 'dark' ? 'all' : 'not all';
  }

  function followBrowserTheme() {
    setTheme(prefersLight.matches ? 'light' : 'dark');
  }

  followBrowserTheme();

  document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.theme-switcher');

    function updateLabel() {
      buttons.forEach(function(button) {
        const label = root.dataset.theme === 'dark' ? button.dataset.labelLight : button.dataset.labelDark;
        button.setAttribute('aria-label', label);
        button.title = label;
      });
    }

    updateLabel();
    buttons.forEach(function(button) {
      button.addEventListener('click', function() {
        setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
        updateLabel();
      });
    });

    prefersLight.addEventListener('change', function() {
      followBrowserTheme();
      updateLabel();
    });

    window.addEventListener('pageshow', function(event) {
      if (event.persisted) {
        followBrowserTheme();
        updateLabel();
      }
    });
  });
})();
