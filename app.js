/* ==========================================================================
   PICTS Lernreise Timeline App Logic
   ========================================================================== */

// Station Detailed Descriptions Database
const STATIONS_DATA = {
  1: {
    badge: "Station 1",
    title: "Ausgangslage",
    image: "images/station1.jpg",
    description: `
      <p>Der Start in das PICTS Basismodul fiel in eine besonders arbeitsintensive Phase: meine Zeit als Klassenlehrer der Klasse 5c. Zu Beginn standen viele grundsätzliche Fragen im Raum:</p>
      <ul>
        <li>Wie lässt sich Medienbildung sinnvoll und nachhaltig in den ohnehin dichten Unterrichtsalltag integrieren?</li>
        <li>Welche digitalen Kompetenzen benötigen Schülerinnen und Schüler wirklich für ihre Zukunft?</li>
        <li>Wie kann ich als Lehrperson unterstützen, ohne den Fokus auf den Kernunterricht zu verlieren?</li>
      </ul>
      <p>Diese konkrete und praxisnahe Ausgangslage bildete das ideale Fundament für meine gesamte Lernreise. Sie stellte sicher, dass alle theoretischen PICTS-Konzepte direkt an der Realität des Klassenzimmers gemessen und erprobt werden konnten.</p>
    `
  },
  2: {
    badge: "Station 2",
    title: "Modell, das sich bewährt hat",
    image: "images/station2.jpg",
    description: `
      <p>Auf der Suche nach geeigneten digitalen Lernwerkzeugen stellt man schnell fest: Viele fertige Plattformen sind entweder zu starr, werbeüberladen oder passen didaktisch nicht exakt zum aktuellen Lernstand der Klasse.</p>
      <p>Als überaus erfolgreiches Modell hat sich für mich daher herausgestellt, <strong>eigene massgeschneiderte Lernwebsites zu programmieren</strong>. Statt Kompromisse bei vorgefertigten Tools einzugehen, baue ich genau die Werkzeuge, die für den Unterrichtsalltag gebraucht werden.</p>
      <p>Dieses Vorgehen hat entscheidende Vorteile:</p>
      <ul>
        <li><strong>Volle didaktische Kontrolle:</strong> Aufbau, Sprache und Interaktionsformen entsprechen exakt den Lernzielen.</li>
        <li><strong>Fokus auf das Wesentliche:</strong> Keine Ablenkung durch unnötige Zusatzfunktionen oder Werbung.</li>
        <li><strong>Vorbildfunktion:</strong> Schülerinnen und Schüler erleben hautnah, dass digitale Welten nicht nur konsumiert, sondern aktiv gestaltet und selbst erschaffen werden können.</li>
      </ul>
    `
  },
  3: {
    badge: "Station 3",
    title: "Support-Erfahrung & Vernetzung",
    image: "images/station3.jpg",
    description: `
      <p>Eine zentrale Säule der PICTS-Rolle ist der Support und die Vernetzung. Mein prägendster Meilenstein in diesem Bereich war die Initiierung und der Aufbau des <strong>PICTS-Netzwerks Aargau</strong>.</p>
      <p>Ausgehend von ersten persönlichen Support-Kontakten und Beratungsgesprächen wuchs schnell die Erkenntnis, dass Einzelkämpfer an Schulen eine gemeinsame Plattform benötigen. Nach dem ersten Austausch mit Vertretern des BKS (Departement Bildung, Kultur und Sport) und imedias nahm die Idee konkrete Formen an.</p>
      <p>Heute verfügt das Netzwerk über:</p>
      <ul>
        <li>Eine eigene Online-Plattform (<a href="https://picts-ag.ch" target="_blank" rel="noopener noreferrer">picts-ag.ch</a>) für Austausch und Ressourcenteilung.</li>
        <li>Offizielle gedruckte Visitenkarten zur Etablierung des Netzwerks bei Schulleitungen und IT-Verantwortlichen.</li>
        <li>Ein wachsendes Fundament, das zeigt, wie aus einfachem Support ein tragfähiges, kollaboratives kantonales Netzwerk entstehen kann.</li>
      </ul>
    `
  },
  4: {
    badge: "Station 4",
    title: "Methodischer Lernmoment",
    image: "images/station4.jpg",
    description: `
      <p>Unterrichtsvorbereitung im digitalen Zeitalter bedeutet oft, unzählige Arbeitsblätter einzeln anzupassen. Mein wichtigster methodischer Lernmoment war daher der fundamentale Schritt: <strong>Weg vom einmaligen Unterrichtsmaterial, hin zu wiederverwendbaren, flexiblen Werkzeugen und Templates.</strong></p>
      <p>Statt für jedes Thema neue isolierte Dokumente zu entwerfen, habe ich universell einsetzbare Vorlagen entwickelt:</p>
      <ul>
        <li>Strukturierte Layout-Vorlagen für eine einheitliche und barrierefreie Arbeitsblatt-Gestaltung.</li>
        <li>Digitale Bewertungsraster, die transparent und zeitsparend Kriterien abbilden.</li>
        <li>Flexible HTML/CSS-Templates für interaktive Lernumgebungen, die sich mit minimalem Aufwand für neue Fächer oder Themen anpassen lassen.</li>
      </ul>
      <p>Dieser strukturierte Vorlagen-Ansatz spart im Alltag wertvolle Zeit und sorgt gleichzeitig für eine professionelle, konsistente Lernumgebung für die SuS.</p>
    `
  },
  5: {
    badge: "Station 5",
    title: "Erkenntnis als Lernender",
    image: "images/station5.jpg",
    description: `
      <p>Das PICTS Basismodul bot eine breite Palette an Gelegenheiten, um selbst in die Rolle des Lernenden zu schlüpfen. Dabei durfte ich zahlreiche neue, innovative Softwaretools und digitale Arbeitsformen kennenlernen.</p>
      <p>Meine wichtigste Erkenntnis hierbei: <strong>Die Hemmschwelle zum Ausprobieren muss niedrig sein.</strong> Ich habe es mir zur Aufgabe gemacht, neue Instrumente direkt mit den Schülerinnen und Schülern im Unterricht zu testen.</p>
      <p>Gemeinsam haben wir:</p>
      <ul>
        <li>Neue kollaborative Boards ausprobiert, um Ideen visuell zu strukturieren.</li>
        <li>Digitale Medien aktiv in verschiedene Arbeitsformen (Einzelarbeit, Gruppenprojekte, Klassenfeedback) integriert.</li>
        <li>Wertvolle Einblicke gewonnen, welche digitalen Arbeitsmittel die Lernmotivation und die kreative Entfaltung der SuS tatsächlich steigern.</li>
      </ul>
    `
  },
  6: {
    badge: "Station 6",
    title: "Praxistransfer zum Schulstart",
    image: "images/station6.jpg",
    description: `
      <p>Die erworbenen PICTS-Kompetenzen zeigten ihren wahren Wert im direkten Praxistransfer zum Start des neuen Schuljahres. Anstatt digitale Souveränität nur theoretisch zu predigen, habe ich sie als Klassenlehrperson aktiv vorgelebt und die gesamte Klassen-Infrastruktur modernisiert.</p>
      <p>Konkret umgesetzt wurden zum Schulstart:</p>
      <ul>
        <li><strong>Evulpo-Logins:</strong> Schnelle Bereitstellung und Einführung der Plattform-Zugänge für alle Schüler.</li>
        <li><strong>Digitale Elternkommunikation:</strong> Strukturierte Elternbriefe und eine eigene digitale Einführungswebsite, die alle wichtigen Infos zentral bündelt.</li>
        <li><strong>Pädagogische Einbettung:</strong> Verknüpfung der digitalen Mediennutzung mit klaren Verhaltensregeln auf der Basis der <em>Neuen Autorität</em> (Präsenz, Transparenz und Beziehungsarbeit).</li>
      </ul>
      <p>Dies demonstriert, dass Technologie dann am wirkungsvollsten ist, wenn sie mit starker pädagogischer Haltung und klaren Strukturen Hand in Hand geht.</p>
    `
  },
  7: {
    badge: "Station 7",
    title: "Ausblick & Zukünftige Ziele",
    image: "images/station7.jpg",
    description: `
      <p>Das PICTS Basismodul bildet den Abschluss einer wichtigen Phase, ist jedoch gleichzeitig der Startschuss für die Zukunft. Die Lernreise und die digitale Weiterentwicklung gehen kontinuierlich weiter.</p>
      <p>Meine nächsten Schritte und Ziele umfassen:</p>
      <ul>
        <li><strong>Ausbau des PICTS-Netzwerks Aargau:</strong> Gewinnung weiterer PICTS-Lehrpersonen zur Stärkung des Erfahrungsaustauschs im Aargau und Etablierung regelmässiger Treffen.</li>
        <li><strong>Weitere Software-Entwicklungen:</strong> Programmierung zusätzlicher massgeschneiderter, interaktiver Tools zur Unterstützung von Lehrpersonen und Schülerinnen im täglichen Unterricht.</li>
        <li><strong>Schulinterne Coachings:</strong> Weitergabe des erworbenen Wissens an Kolleginnen und Kollegen vor Ort, um die Medienbildung an der gesamten Schule nachhaltig zu fördern.</li>
      </ul>
    `
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const themeToggleBtn = document.getElementById("theme-toggle");
  const scrollProgressBar = document.getElementById("scroll-progress-bar");
  const timelineItems = document.querySelectorAll(".timeline-item");
  const detailsDialog = document.getElementById("details-dialog");
  const dialogCloseBtn = document.getElementById("close-dialog");
  const dialogCloseBtnFooter = document.getElementById("close-dialog-btn-footer");
  const dialogBadge = document.getElementById("dialog-badge");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogImage = document.getElementById("dialog-image");
  const dialogDescription = document.getElementById("dialog-description");

  /* ==========================================================================
     Theme Controller (Dark/Light Mode)
     ========================================================================== */
  
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme;
    }
    // Fallback to system preference
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  };

  // Initialize Theme
  setTheme(getPreferredTheme());

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    setTheme(newTheme);
  });

  /* ==========================================================================
     Scroll Progress Indicator
     ========================================================================== */
  
  const updateScrollProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (scrollHeight > 0) {
      const percentage = (scrollTop / scrollHeight) * 100;
      scrollProgressBar.style.width = `${percentage}%`;
    } else {
      scrollProgressBar.style.width = "0%";
    }
  };

  window.addEventListener("scroll", updateScrollProgress);
  // Trigger once on load to set initial state
  updateScrollProgress();

  /* ==========================================================================
     Timeline Entrance Scroll Animation (Intersection Observer)
     ========================================================================== */
  
  const timelineObserverOptions = {
    root: null, // Viewport
    rootMargin: "0px 0px -15% 0px", // Trigger slightly before element reaches bottom center
    threshold: 0.15 // 15% visibility required
  };

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  }, timelineObserverOptions);

  timelineItems.forEach(item => {
    timelineObserver.observe(item);
  });

  /* ==========================================================================
     Interactive Modal Dialog Controller
     ========================================================================== */
  
  const openModal = (stationId) => {
    const data = STATIONS_DATA[stationId];
    if (!data) return;

    // Populate contents
    dialogBadge.textContent = data.badge;
    dialogTitle.textContent = data.title;
    dialogImage.src = data.image;
    dialogImage.alt = `Detaillierte Illustration für: ${data.title}`;
    dialogDescription.innerHTML = data.description;

    // Open native dialog
    detailsDialog.showModal();
    // Add scroll lock on body
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    detailsDialog.close();
    // Restore scrolling
    document.body.style.overflow = "";
  };

  // Open details event bindings
  document.querySelectorAll(".open-details-btn").forEach(button => {
    button.addEventListener("click", (e) => {
      const targetId = e.currentTarget.getAttribute("data-target");
      openModal(targetId);
    });
  });

  // Close event bindings
  dialogCloseBtn.addEventListener("click", closeModal);
  dialogCloseBtnFooter.addEventListener("click", closeModal);

  // Close modal when hitting ESC (handled natively, but we ensure body scroll is restored)
  detailsDialog.addEventListener("cancel", () => {
    document.body.style.overflow = "";
  });

  /* ==========================================================================
     MANDATORY Light-Dismiss Dialog Fallback (For Non-supporting Browsers)
     ========================================================================== */
  
  // Close dialog on backdrop click
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    detailsDialog.addEventListener("click", (event) => {
      // Direct click on dialog element = backdrop click
      if (event.target !== detailsDialog) return;

      const rect = detailsDialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );

      // If clicked outside the content bounding box, dismiss
      if (!isDialogContent) {
        closeModal();
      }
    });
  }
});
