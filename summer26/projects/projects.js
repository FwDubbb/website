(() => {
  const routeData = {
    cost: {
      status: 'LOWEST TOTAL FARE',
      method: 'Minimum total cost',
      path: 'BIS → DEN → ORD → JFK',
      priority: 'Fare in dollars',
      result: 'Dijkstra with fare weights',
      pathD: 'M90 210 L245 90 L385 175 L675 205'
    },
    miles: {
      status: 'SHORTEST TOTAL DISTANCE',
      method: 'Minimum total miles',
      path: 'BIS → MSP → ORD → JFK',
      priority: 'Miles traveled',
      result: 'Dijkstra with distance weights',
      pathD: 'M90 210 L245 285 L385 175 L675 205'
    },
    hops: {
      status: 'FEWEST CONNECTIONS',
      method: 'Minimum unit-weight path',
      path: 'BIS → ORD → JFK',
      priority: 'One unit per directed flight',
      result: 'Dijkstra with unit weights',
      pathD: 'M90 210 L385 175 L675 205'
    }
  };

  const routeButtons = [...document.querySelectorAll('[data-route]')];
  const routePath = document.querySelector('#routeHighlight path');
  routeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const data = routeData[button.dataset.route];
      if (!data) return;
      routeButtons.forEach((item) => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
      document.getElementById('routeStatus').textContent = data.status;
      document.getElementById('routeMethod').textContent = data.method;
      document.getElementById('routePath').textContent = data.path;
      document.getElementById('routePriority').textContent = data.priority;
      document.getElementById('routeResult').textContent = data.result;
      if (routePath) {
        routePath.style.animation = 'none';
        routePath.setAttribute('d', data.pathD);
        requestAnimationFrame(() => {
          routePath.style.animation = '';
        });
      }
    });
  });

  const flightQueryData = {
    airport: { number: '01', title: 'Display airport details', description: 'Resolve an airport code and return the information stored for that airport.', input: 'Airport code', output: 'Airport name, city, state, and other stored details', engine: 'Unordered-map index lookup' },
    state: { number: '02', title: 'List airports in a state', description: 'Find every airport whose record belongs to the selected state and report both the list and total count.', input: 'State name or abbreviation', output: 'Matching airports and number found', engine: 'Airport-record filtering' },
    departures: { number: '03', title: 'Show flights leaving a source', description: 'Retrieve every directed flight whose origin matches the selected airport.', input: 'Source airport code', output: 'All outbound flight options', engine: 'Origin-index adjacency lookup' },
    arrivals: { number: '04', title: 'Show flights arriving at a destination', description: 'Find every directed flight whose destination matches the selected airport.', input: 'Destination airport code', output: 'All inbound flight options', engine: 'Destination scan across directed routes' },
    direct: { number: '05', title: 'Find direct flights between two airports', description: 'Access every stored flight option for one exact origin-to-destination pair.', input: 'Source and destination codes', output: 'Direct flights, if available', engine: '3D vector route lookup' },
    path: { number: '06', title: 'Find a path with stops', description: 'Search the directed graph for a valid sequence of flights even when no direct route exists.', input: 'Source and destination codes', output: 'A valid multi-stop path with flight details', engine: 'Queue-based breadth-first search' },
    mincost: { number: '07', title: 'Find the minimum-cost route', description: 'Compare route totals using fare as the edge weight.', input: 'Source and destination codes', output: 'Cheapest available route and fare', engine: 'Dijkstra with monetary cost weights' },
    minmiles: { number: '08', title: 'Find the minimum-mile route', description: 'Compare route totals using flight distance as the edge weight.', input: 'Source and destination codes', output: 'Shortest-distance route and mileage', engine: 'Dijkstra with distance weights' },
    minhops: { number: '09', title: 'Find the route with the fewest connections', description: 'Treat every directed flight as an edge with weight one and minimize the total number of connections.', input: 'Source and destination codes', output: 'Minimum-hop path and airport sequence', engine: 'Dijkstra with unit edge weights' },
    withinflights: { number: '10', title: 'Find destinations reachable within F flights', description: 'Start from one airport after time T and limit exploration to a maximum number of flight legs.', input: 'Source, time T, and flight limit F', output: 'All destinations meeting the hop limit', engine: 'Queue-based flight-limited reachability' },
    underfare: { number: '11', title: 'Find destinations under a total fare', description: 'Explore destinations that remain reachable without exceeding the customer maximum budget.', input: 'Source, time T, and fare limit M', output: 'Reachable destinations within budget', engine: 'Queue-based fare-constrained reachability' },
    underhours: { number: '12', title: 'Find destinations reachable within H hours', description: 'Limit possible trips using the customer maximum elapsed travel time, including waiting and flight time.', input: 'Source, time T, and hour limit H', output: 'Destinations reachable within the time window', engine: 'Queue-based time-constrained search' },
    earliest: { number: '13', title: 'Find the earliest arrival after time T', description: 'Evaluate flights that depart after the current arrival time and keep the earliest known arrival at each airport.', input: 'Source, destination, and starting time T', output: 'Earliest arrival time and airport path', engine: 'Time-aware earliest-arrival search' },
    viahops: { number: '14', title: 'Travel through M using the fewest flights', description: 'Run the fewest-flight search from the source to M, then continue from M to the destination using the first segment arrival time.', input: 'Source, destination, required stop M, and time T', output: 'Two sequential minimum-flight path results', engine: 'Two-stage search: source → M → destination' },
    viaearly: { number: '15', title: 'Travel through M with the earliest arrival', description: 'Find the earliest source-to-M arrival, then use that arrival time to search from M to the final destination.', input: 'Source, destination, required stop M, and time T', output: 'Two sequential earliest-arrival path results', engine: 'Two-stage time-aware search' },
    viacheap: { number: '16', title: 'Travel through M at the lowest fare', description: 'Run a minimum-cost search from the source to M, then continue from M to the destination using the first segment arrival time.', input: 'Source, destination, required stop M, and time T', output: 'Two sequential minimum-cost path results', engine: 'Two-stage weighted search' }
  };

  const flightQueryButtons = [...document.querySelectorAll('[data-flight-query]')];
  flightQueryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const data = flightQueryData[button.dataset.flightQuery];
      if (!data) return;
      flightQueryButtons.forEach((item) => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
      document.getElementById('flightQueryNumber').textContent = data.number;
      document.getElementById('flightQueryTitle').textContent = data.title;
      document.getElementById('flightQueryDescription').textContent = data.description;
      document.getElementById('flightQueryInput').textContent = data.input;
      document.getElementById('flightQueryOutput').textContent = data.output;
      document.getElementById('flightQueryEngine').textContent = data.engine;
    });
  });

  const calendarCompareData = {
    lsc: {
      before: {
        image: '../oldlsc.png',
        alt: 'Original LSC weekly calendar view',
        badge: 'ORIGINAL / LSC WEEK',
        title: 'Original LSC week view',
        caption: 'Events were positioned mainly by time. When many bookings overlapped, cards became narrow, titles were clipped, and employees could not quickly see the requester or enough booking context.'
      },
      after: {
        image: '../newlsc.png',
        alt: 'Redesigned LSC weekly bookings view',
        badge: 'REDESIGNED / LSC WEEK',
        title: 'Redesigned LSC week view',
        caption: 'Each day becomes an event-based column. Past, current, future, and open states are immediately visible; the current day is clearly marked; and each card has room for time, location, purpose, and requester context.'
      }
    },
    vehicles: {
      before: {
        image: '../oldveh.png',
        alt: 'Original vehicle weekly calendar view',
        badge: 'ORIGINAL / VEHICLES WEEK',
        title: 'Original vehicle week view',
        caption: 'The time-grid layout technically displayed reservations, but simultaneous bookings produced extremely narrow cards. Vehicle numbers and booking details were difficult to scan, and availability was not obvious.'
      },
      after: {
        image: '../newveh.png',
        alt: 'Redesigned vehicle weekly bookings view',
        badge: 'REDESIGNED / VEHICLES WEEK',
        title: 'Redesigned vehicle week view',
        caption: 'Vehicles are now grouped by day as readable booking records. Color communicates status, requester and purpose details are visible, available vehicles are clearly separated, and a booking action is placed directly in the card.'
      }
    },
    day: {
      after: {
        image: '../newday.png',
        alt: 'New vehicle daily calendar view',
        badge: 'ADDED / VEHICLES DAY VIEW',
        title: 'A dedicated day view that did not exist before',
        caption: 'The new day view summarizes what is happening now, what is coming up, what happened earlier, all-day activity, and currently available vehicles. Current events appear first so the page answers the most urgent question immediately.'
      }
    }
  };

  const calendarCompare = document.getElementById('calendarCompare');
  if (calendarCompare) {
    const areaButtons = [...calendarCompare.querySelectorAll('[data-compare-area]')];
    const versionButtons = [...calendarCompare.querySelectorAll('[data-compare-version]')];
    const compareImage = document.getElementById('calendarCompareImage');
    const compareBadge = document.getElementById('calendarCompareBadge');
    const compareTitle = document.getElementById('calendarCompareTitle');
    const compareCaption = document.getElementById('calendarCompareCaption');
    let selectedArea = 'lsc';
    let selectedVersion = 'before';

    function renderCalendarComparison() {
      const areaData = calendarCompareData[selectedArea];
      if (!areaData[selectedVersion]) selectedVersion = 'after';
      const data = areaData[selectedVersion];

      areaButtons.forEach((button) => { const active = button.dataset.compareArea === selectedArea; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
      versionButtons.forEach((button) => {
        const isBefore = button.dataset.compareVersion === 'before';
        button.disabled = selectedArea === 'day' && isBefore;
        button.classList.toggle('active', button.dataset.compareVersion === selectedVersion);
        button.setAttribute('aria-pressed', String(button.dataset.compareVersion === selectedVersion));
      });

      if (compareImage) {
        compareImage.style.animation = 'none';
        compareImage.src = data.image;
        compareImage.alt = data.alt;
        requestAnimationFrame(() => { compareImage.style.animation = ''; });
      }
      if (compareBadge) compareBadge.textContent = data.badge;
      if (compareTitle) compareTitle.textContent = data.title;
      if (compareCaption) compareCaption.textContent = data.caption;
    }

    areaButtons.forEach((button) => {
      button.addEventListener('click', () => {
        selectedArea = button.dataset.compareArea;
        if (selectedArea === 'day') selectedVersion = 'after';
        renderCalendarComparison();
      });
    });

    versionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (button.disabled) return;
        selectedVersion = button.dataset.compareVersion;
        renderCalendarComparison();
      });
    });

    renderCalendarComparison();
  }

  // These controls choose an illustrative state, rather than separate tab panels.
  document.querySelectorAll('.route-controls, .compare-control-group').forEach(group => group.setAttribute('role', 'group'));
  document.querySelectorAll('[data-route], [data-flight-query]').forEach(button => button.setAttribute('aria-pressed', String(button.classList.contains('active'))));
  document.querySelector('.route-output')?.setAttribute('aria-live', 'polite');
  document.querySelector('.compare-figure figcaption')?.setAttribute('aria-live', 'polite');


// A short product preview; the backend flow can be explored without leaving the page.
document.querySelectorAll('.experience-machine').forEach(machine => {
  const toggle = machine.querySelector('.machine-switch');
  const preview = machine.querySelector('.phone-surface');
  const backend = machine.querySelector('.machine-underlay');
  function showBackend(active) {
    machine.classList.toggle('inspecting', active);
    toggle.setAttribute('aria-pressed', String(active));
    preview.inert = active;
    preview.setAttribute('aria-hidden', String(active));
    backend.inert = !active;
    backend.setAttribute('aria-hidden', String(!active));
  }
  toggle.addEventListener('click', () => showBackend(!machine.classList.contains('inspecting')));
  showBackend(false);
});
document.getElementById('openGuideChallenge')?.addEventListener('click', () => {
  const section = document.getElementById('section-challenges');
  section.tabIndex = -1;
  section.focus({preventScroll: true});
  section.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
});
const imageShell = document.querySelector('.compare-image-shell');
if (imageShell) {
  imageShell.tabIndex = 0;
  imageShell.setAttribute('role', 'region');
  imageShell.setAttribute('aria-label', 'Calendar screenshot; scroll horizontally to see the full image');
}

})();

// Match the section highlight to the anchor's landing position below the sticky nav.
(() => {
  const navigation = document.querySelector('.project-sections');
  if (!navigation) return;

  const items = [...navigation.querySelectorAll('a[href^="#"]')]
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);
  let destination = null;
  let frame = 0;

  function markCurrent(item) {
    items.forEach(({ link }) => {
      if (link === item?.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateCurrent() {
    frame = 0;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    if (destination) {
      // Keep the clicked link selected throughout native smooth scrolling.
      const maximum = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const landing = Math.min(maximum, Math.max(0,
        scrollY + destination.section.getBoundingClientRect().top - offset));
      markCurrent(destination);
      if (Math.abs(scrollY - landing) > 2) return;
      destination = null;
    }

    // More than one section can be visible; the last heading to cross this line wins.
    let current = null;
    items.forEach(item => {
      if (item.section.getBoundingClientRect().top <= offset + 2) current = item;
    });
    // The final section may be too short to reach the anchor offset.
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      current = items.at(-1);
    }
    markCurrent(current);
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateCurrent);
  }

  navigation.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const item = items.find(({ link }) => link === event.target.closest('a'));
    if (!item) return;
    destination = item;
    markCurrent(item);
    scheduleUpdate();
  });

  function resumeTracking() {
    destination = null;
    scheduleUpdate();
  }

  // If the visitor interrupts a jump, immediately follow their manual scrolling.
  window.addEventListener('wheel', resumeTracking, { passive: true });
  window.addEventListener('touchstart', resumeTracking, { passive: true });
  window.addEventListener('pointerdown', resumeTracking, { passive: true });
  window.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) resumeTracking();
  });
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('scrollend', resumeTracking);
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  window.addEventListener('hashchange', () => {
    destination = items.find(({ link }) => link.hash === location.hash) || null;
    if (destination) markCurrent(destination);
    scheduleUpdate();
  });
  if ('ResizeObserver' in window) new ResizeObserver(scheduleUpdate).observe(document.body);
  scheduleUpdate();
})();
