// Runs last in the bundle: everything above has registered on window by now.
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(window.KIT.Site));
const splash = document.getElementById('jep-splash');
if (splash) {
  // The splash is a loading screen: it lifts once the hero photo is ready to show,
  // and never waits on it for more than 1.5s.
  const hero = new Image();
  hero.src = window.__resources.heroTruckMtn;
  Promise.race([hero.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]).then(() => {
    splash.classList.add('jep-hide');
    setTimeout(() => splash.remove(), 500);
  });
}
