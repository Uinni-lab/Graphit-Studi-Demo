var currentPanelIndex = 0;
var selectedCourseValue = null;

var topicStatus = {};   
var deckOrder = TOPICS.slice();
var deckPointer = 0;

var STATUS_COLORS = {
  known: '#1f9d55',
  interested: '#9b59b6',
  unknown: '#c0392b',
  none: '#d0cec8'
};


// Panel-Navigation

function showPanel(panelIndex) {
  currentPanelIndex = panelIndex;

  document.querySelectorAll('.panel').forEach(function (panel, index) {
    panel.classList.toggle('active', index === panelIndex);
  });
  document.querySelectorAll('#nav-studi .nav-tab').forEach(function (tab, index) {
    tab.classList.toggle('active', index === panelIndex);
  });

  if (panelIndex === 2) renderPathGraph();
  if (panelIndex === 3) renderCoursework();
  if (panelIndex === 4) renderMatchList();
  if (panelIndex === 5) renderProgress();
}


// Schritt 1: Kurs auswählen

function renderCourseGrid() {
  var grid = document.getElementById('course-grid');
  grid.innerHTML = '';
  COURSE.options.forEach(function (option) {
    var card = document.createElement('div');
    card.className = 'course-card' + (option.value === selectedCourseValue ? ' selected' : '');
    card.onclick = function () { selectCourse(option.value); };
    card.innerHTML =
      '<h3>' + option.label + '</h3>' +
      '<p>' + option.fach + ' · ' + option.semester + '</p>';
    grid.appendChild(card);
  });
}

function selectCourse(value) {
  selectedCourseValue = value;
  renderCourseGrid();
  document.getElementById('course-start-btn').disabled = false;
}

function startCourse() {
//  var option = COURSE.options.filter(function (o) { return o.value === selectedCourseValue; })[0];
//  document.getElementById('footer-course-info').textContent =
//    option ? (option.label + ' · ' + option.fach) : '';
  initSwipeDeck();
  showPanel(1);
}


// Schritt 2: Swipe

function initSwipeDeck() {
  topicStatus = {};
  deckOrder = TOPICS.slice();
  deckPointer = 0;
  renderSwipeDeck();
}

function renderSwipeDeck() {
  var deckEl = document.getElementById('swipe-deck');
  deckEl.innerHTML = '';

  var remaining = deckOrder.slice(deckPointer);

  if (remaining.length === 0) {
    deckEl.innerHTML =
      '<div class="swipe-empty">' +
      '<span style="font-size:1.6rem;">Sehr gut!</span>' +
      '<span>Alle Themen eingeschätzt!</span>' +
      '<span>Weiter zu Schritt 3 (Mein Lernpfad).</span>' +
      '</div>';
    document.getElementById('swipe-progress').textContent =
      TOPICS.length + ' / ' + TOPICS.length + ' Themen eingeschätzt';
    return;
  }

  // die obersten 3 Karten gestapelt rendern, nur die oberste ist interaktiv
  var stack = remaining.slice(0, 3).reverse();
  stack.forEach(function (topic, stackIndex) {
    var isTop = stackIndex === stack.length - 1;
    var card = document.createElement('div');
    card.className = 'swipe-card';
    card.style.transform = 'scale(' + (1 - (stack.length - 1 - stackIndex) * 0.04) +
      ') translateY(' + ((stack.length - 1 - stackIndex) * 8) + 'px)';
    card.style.zIndex = stackIndex;

    var prereqLabels = topic.prereqs.map(function (id) {
      var found = TOPICS.filter(function (t) { return t.id === id; })[0];
      return found ? found.label : id;
    });

    var resourceIcons = { video: '', artikel: '', uebung: '', tool: '' };
    var resourcesHtml = (topic.resources || []).map(function (res) {
      return '<span class="swipe-card-resource">' + (resourceIcons[res.type] || '') + ' ' + res.label + '</span>';
    }).join('');

    card.innerHTML =
      '<div class="swipe-stamp swipe-stamp-known">Bekannt</div>' +
      '<div class="swipe-stamp swipe-stamp-unknown">Unbekannt</div>' +
      '<div class="swipe-stamp swipe-stamp-interested">Interesse</div>' +
      '<div class="swipe-card-category">' + topic.category + '</div>' +
      '<div class="swipe-card-label">' + topic.label + '</div>' +
      (topic.competency ? '<div class="swipe-card-competency">' + topic.competency + '</div>' : '') +
      (topic.explanation ? '<div class="swipe-card-explanation">' + topic.explanation + '</div>' : '') +
      (resourcesHtml ? '<div class="swipe-card-resources">' + resourcesHtml + '</div>' : '') +
      '<div class="swipe-card-prereqs">' +
      (prereqLabels.length ? 'Setzt voraus: ' + prereqLabels.join(', ') : 'Keine Voraussetzungen') +
      '</div>';

    deckEl.appendChild(card);
    if (isTop) attachSwipeGestures(card, topic.id);
  });

  document.getElementById('swipe-progress').textContent =
    deckPointer + ' / ' + TOPICS.length + ' Themen eingeschätzt';
}

function attachSwipeGestures(cardEl, topicId) {
  var hammer = new Hammer(cardEl);
  hammer.get('pan').set({ direction: Hammer.DIRECTION_ALL, threshold: 5 });

  var stampKnown = cardEl.querySelector('.swipe-stamp-known');
  var stampUnknown = cardEl.querySelector('.swipe-stamp-unknown');
  var stampInterested = cardEl.querySelector('.swipe-stamp-interested');

  hammer.on('pan', function (event) {
    cardEl.style.transition = 'none';
    cardEl.style.transform =
      'translate(' + event.deltaX + 'px,' + event.deltaY + 'px) rotate(' + (event.deltaX / 18) + 'deg)';

    stampKnown.style.opacity = event.deltaX > 20 ? Math.min(event.deltaX / 100, 1) : 0;
    stampUnknown.style.opacity = event.deltaX < -20 ? Math.min(-event.deltaX / 100, 1) : 0;
    stampInterested.style.opacity = (event.deltaY < -20 && Math.abs(event.deltaX) < 60) ? Math.min(-event.deltaY / 100, 1) : 0;
  });

  hammer.on('panend', function (event) {
    var threshold = 90;
    if (event.deltaY < -threshold && Math.abs(event.deltaX) < 70) {
      finishSwipeAnimation(cardEl, 0, -400, 'interested', topicId);
    } else if (event.deltaX > threshold) {
      finishSwipeAnimation(cardEl, 500, event.deltaY, 'known', topicId);
    } else if (event.deltaX < -threshold) {
      finishSwipeAnimation(cardEl, -500, event.deltaY, 'unknown', topicId);
    } else {
      cardEl.style.transition = 'transform 0.25s ease';
      cardEl.style.transform = 'translate(0,0) rotate(0deg)';
    }
  });
}

function finishSwipeAnimation(cardEl, x, y, status, topicId) {
  cardEl.style.transition = 'transform 0.35s ease';
  cardEl.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (x / 12) + 'deg)';
  setTimeout(function () { classify(status, topicId); }, 180);
}

// Buttons rufen classifyTop() auf
function classifyTop(status) {
  var remaining = deckOrder.slice(deckPointer);
  if (remaining.length === 0) return;
  classify(status, remaining[0].id);
}

function classify(status, topicId) {
  topicStatus[topicId] = status;
  deckPointer++;
  renderSwipeDeck();
}


// Graph-Renderfunktion (D3 force layout)
// Kann für weitere Graph-Ansichten wiederverwendet werden,indem man ihr andere colorFn/radiusFn/onNodeClick übergibt.

function graphitRenderForceGraph(options) {
  var svgEl = document.getElementById(options.svgId);
  var svgWidth = Math.max(svgEl.clientWidth, 500);
  var svgHeight = Math.max(svgEl.clientHeight, 500);

  var svg = d3.select('#' + options.svgId).attr('viewBox', '0 0 ' + svgWidth + ' ' + svgHeight);
  svg.selectAll('*').remove();

  var defs = svg.append('defs');
  defs.append('marker')
    .attr('id', options.svgId + '-arrow')
    .attr('viewBox', '0 -4 8 8')
    .attr('refX', 20).attr('refY', 0)
    .attr('markerWidth', 5).attr('markerHeight', 5)
    .attr('orient', 'auto')
    .append('path').attr('d', 'M0,-4L8,0L0,4').attr('fill', '#c8ccd1');

  var group = svg.append('g');
  svg.call(d3.zoom().scaleExtent([0.2, 4]).on('zoom', function (event) {
    group.attr('transform', event.transform);
  }));

  var simulation = d3.forceSimulation(options.nodes)
    .force('link', d3.forceLink(options.edges).id(function (d) { return d.id; }).distance(90))
    .force('charge', d3.forceManyBody().strength(-260))
    .force('center', d3.forceCenter(svgWidth / 2, svgHeight / 2))
    .force('collision', d3.forceCollide(function (d) { return options.radiusFn(d) + 8; }));

  var link = group.append('g').selectAll('line')
    .data(options.edges).join('line')
    .attr('stroke', '#dce5f0')
    .attr('stroke-width', 1.4)
    .attr('marker-end', 'url(#' + options.svgId + '-arrow)');

  var node = group.append('g').selectAll('circle')
    .data(options.nodes).join('circle')
    .attr('r', options.radiusFn)
    .attr('fill', options.colorFn)
    .attr('stroke', options.strokeFn || '#ffffff')
    .attr('stroke-width', options.strokeWidthFn || 2)
    .attr('stroke-dasharray', options.dashFn ? options.dashFn : null)
    .style('cursor', options.onNodeClick ? 'pointer' : 'default')
    .call(d3.drag()
      .on('start', function (event, d) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x; d.fy = d.y;
      })
      .on('drag', function (event, d) { d.fx = event.x; d.fy = event.y; })
      .on('end', function (event, d) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null; d.fy = null;
      }));

  if (options.onNodeClick) node.on('click', function (event, d) { options.onNodeClick(d); });
  if (options.onNodeHover) {
    node.on('mouseenter', function (event, d) { options.onNodeHover(event, d); });
    node.on('mouseleave', function () { if (options.onNodeLeave) options.onNodeLeave(); });
  }

  var label = group.append('g').selectAll('text')
    .data(options.nodes).join('text')
    .attr('text-anchor', 'middle')
    .attr('dy', function (d) { return -(options.radiusFn(d) + 6); })
    .attr('font-size', 9.5)
    .attr('fill', '#666666')
    .style('pointer-events', 'none')
    .text(function (d) { return d.label.length > 18 ? d.label.slice(0, 16) + '…' : d.label; });

  simulation.on('tick', function () {
    link.attr('x1', function (d) { return d.source.x; }).attr('y1', function (d) { return d.source.y; })
      .attr('x2', function (d) { return d.target.x; }).attr('y2', function (d) { return d.target.y; });
    node.attr('cx', function (d) { return d.x; }).attr('cy', function (d) { return d.y; });
    label.attr('x', function (d) { return d.x; }).attr('y', function (d) { return d.y; });
  });
}

function isRecommendedNext(topic) {
  if (topicStatus[topic.id] === 'known') return false;
  // Grundlagen themen..macht das aber Sinn?
  if (topic.prereqs.length === 0) return false;
  return topic.prereqs.every(function (id) {
    return topicStatus[id] === 'known' || topicStatus[id] === 'interested';
  });
}


// Schritt 3: Lernpfad

var pathTargetId = null;

function collectAncestors(topicId, collected) {
  var topic = TOPICS.filter(function (t) { return t.id === topicId; })[0];
  if (!topic) return collected;
  topic.prereqs.forEach(function (prereqId) {
    if (collected.indexOf(prereqId) === -1) {
      collected.push(prereqId);
      collectAncestors(prereqId, collected);
    }
  });
  return collected;
}

function collectDirectPostreqs(topicId) {
  return TOPICS.filter(function (t) { return t.prereqs.indexOf(topicId) !== -1; }).map(function (t) { return t.id; });
}

function populatePathTargetSelect() {
  var select = document.getElementById('path-target-select');
  if (!select || select.options.length > 1) return;
  var sorted = TOPICS.slice().sort(function (a, b) { return a.label.localeCompare(b.label); });
  sorted.forEach(function (topic) {
    var opt = document.createElement('option');
    opt.value = topic.id;
    opt.textContent = topic.label;
    select.appendChild(opt);
  });
  select.onchange = function () {
    pathTargetId = select.value || null;
    renderPathGraph();
  };
}

function renderPathGraph() {
  populatePathTargetSelect();

  var nodeIds = null; // alle Themen (Gesamtübersicht)
  if (pathTargetId) {
    var ancestors = collectAncestors(pathTargetId, []);
    var directPostreqs = collectDirectPostreqs(pathTargetId);
    nodeIds = ancestors.concat([pathTargetId]).concat(directPostreqs);
  }

  var relevantTopics = nodeIds ? TOPICS.filter(function (t) { return nodeIds.indexOf(t.id) !== -1; }) : TOPICS;

  var nodes = relevantTopics.map(function (topic) {
    return { id: topic.id, label: topic.label, prereqs: topic.prereqs };
  });
  var edges = [];
  relevantTopics.forEach(function (topic) {
    topic.prereqs.forEach(function (prereqId) {
      if (!nodeIds || nodeIds.indexOf(prereqId) !== -1) {
        edges.push({ source: topic.id, target: prereqId });
      }
    });
  });

  var infoEl = document.getElementById('path-focus-info');
  if (infoEl) {
    if (pathTargetId) {
      var targetTopic = TOPICS.filter(function (t) { return t.id === pathTargetId; })[0];
      infoEl.textContent = 'Detaillierter Lernpfad zu „' + targetTopic.label + '“: alle Voraussetzungen sowie direkt darauf aufbauende Themen.';
    } else {
      infoEl.textContent = 'Gesamtübersicht aller Themen. Wähle oben ein Zielthema, um einen detaillierten Lernpfad dazu zu sehen.';
    }
  }

  var tooltip = document.getElementById('path-tooltip');

  graphitRenderForceGraph({
    svgId: 'path-graph',
    nodes: nodes,
    edges: edges,
    radiusFn: function (d) { return d.id === pathTargetId ? 18 : (topicStatus[d.id] ? 14 : 10); },
    colorFn: function (d) { return STATUS_COLORS[topicStatus[d.id] || 'none']; },
    strokeFn: function (d) {
      if (d.id === pathTargetId) return '#e0a11e';
      return isRecommendedNext(TOPICS.filter(function (t) { return t.id === d.id; })[0]) ? '#e0a11e' : '#ffffff';
    },
    strokeWidthFn: function (d) {
      if (d.id === pathTargetId) return 4;
      return isRecommendedNext(TOPICS.filter(function (t) { return t.id === d.id; })[0]) ? 3 : 2;
    },
    dashFn: function (d) { return (d.id !== pathTargetId && isRecommendedNext(TOPICS.filter(function (t) { return t.id === d.id; })[0])) ? '3,2' : null; },
    onNodeHover: function (event, d) {
      var status = topicStatus[d.id];
      var statusLabel = status === 'known' ? 'Bekannt' : status === 'interested' ? 'Interesse' : status === 'unknown' ? 'Unbekannt' : 'Noch nicht eingeschätzt';
      var fullTopic = TOPICS.filter(function (t) { return t.id === d.id; })[0];
      var resourcesHtml = (fullTopic.resources || []).map(function (res) { return res.label; }).join('<br>');
      document.getElementById('path-tt-label').textContent = d.label;
      document.getElementById('path-tt-competency').textContent = (fullTopic && fullTopic.competency) || '';
      document.getElementById('path-tt-status').textContent = statusLabel;
      document.getElementById('path-tt-resources').innerHTML = resourcesHtml ? (' ' + resourcesHtml) : '';
      tooltip.style.display = 'block';
      tooltip.style.left = (event.pageX + 14) + 'px';
      tooltip.style.top = (event.pageY - 10) + 'px';
    },
    onNodeLeave: function () { tooltip.style.display = 'none'; }
  });
}


// Schritt 4: Studienleistungen 

var courseworkStatus = {};

function toggleCoursework(courseworkId) {
  courseworkStatus[courseworkId] = !courseworkStatus[courseworkId];
  renderCoursework();
}

function renderCoursework() {
  var listEl = document.getElementById('coursework-list');
  listEl.innerHTML = '';

  COURSEWORK.forEach(function (cw) {
    var done = !!courseworkStatus[cw.id];
    var topicLabels = cw.topics.map(function (id) {
      var found = TOPICS.filter(function (t) { return t.id === id; })[0];
      return found ? found.label : id;
    });

    var card = document.createElement('div');
    card.className = 'coursework-card' +
      (done ? ' coursework-done' : '') +
      (!done && cw.mandatory ? ' coursework-open-mandatory' : '');
    card.innerHTML =
      '<label class="coursework-checkbox-wrap">' +
      '<input type="checkbox" ' + (done ? 'checked' : '') + ' onchange="toggleCoursework(\'' + cw.id + '\')">' +
      '</label>' +
      '<div class="coursework-info">' +
      '<div class="coursework-title-row">' +
      '<span class="coursework-title">' + cw.label + '</span>' +
      (cw.mandatory ? '<span class="coursework-tag coursework-tag-mandatory">Pflicht</span>' : '<span class="coursework-tag coursework-tag-optional">Freiwillig</span>') +
      '</div>' +
      '<div class="coursework-meta">Fällig: ' + cw.due + ' · Themen: ' + topicLabels.join(', ') + '</div>' +
      '</div>';
    listEl.appendChild(card);
  });
}

// Schritt 5: Lerngruppen-Vorschlag 

function jaccardSimilarity(setA, setB) {
  var intersection = setA.filter(function (id) { return setB.indexOf(id) !== -1; });
  var union = setA.concat(setB.filter(function (id) { return setA.indexOf(id) === -1; }));
  if (union.length === 0) return { score: 0, shared: [] };
  return { score: intersection.length / union.length, shared: intersection };
}

function renderMatchList() {
  var myKnown = Object.keys(topicStatus).filter(function (id) { return topicStatus[id] === 'known'; });
  var listEl = document.getElementById('match-list');
  listEl.innerHTML = '';

  if (myKnown.length === 0) {
    listEl.innerHTML = '<div class="swipe-empty">Schätze zuerst ein paar Themen in Schritt 2 ein, damit ein Matching berechnet werden kann.</div>';
    return;
  }

  var results = MOCK_STUDIS.map(function (studi) {
    var sim = jaccardSimilarity(myKnown, studi.known);
    return { name: studi.name, score: sim.score, shared: sim.shared };
  }).sort(function (a, b) { return b.score - a.score; });

  results.forEach(function (result) {
    var sharedLabels = result.shared.map(function (id) {
      var found = TOPICS.filter(function (t) { return t.id === id; })[0];
      return found ? found.label : id;
    });
    var card = document.createElement('div');
    card.className = 'match-card';
    card.innerHTML =
      '<div class="match-avatar">' + result.name.charAt(0) + '</div>' +
      '<div class="match-info">' +
      '<div class="match-name">' + result.name + '</div>' +
      '<div class="match-shared">' + (sharedLabels.length ? 'Gemeinsames Vorwissen: ' + sharedLabels.join(', ') : 'Kein gemeinsames Vorwissen') + '</div>' +
      '</div>' +
      '<div class="match-percent">' + Math.round(result.score * 100) + '%</div>';
    listEl.appendChild(card);
  });
}


// Schritt 6: Fortschritt

function renderProgress() {
  var categories = [];
  TOPICS.forEach(function (topic) {
    if (categories.indexOf(topic.category) === -1) categories.push(topic.category);
  });

  var gridEl = document.getElementById('progress-grid');
  gridEl.innerHTML = '';

  categories.forEach(function (category) {
    var topicsInCategory = TOPICS.filter(function (t) { return t.category === category; });
    var knownCount = topicsInCategory.filter(function (t) { return topicStatus[t.id] === 'known'; }).length;
    var percent = Math.round((knownCount / topicsInCategory.length) * 100);

    var card = document.createElement('div');
    card.className = 'progress-card';
    card.innerHTML =
      '<h3>' + category + '</h3>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + percent + '%;"></div></div>' +
      '<div class="progress-caption">' + knownCount + ' / ' + topicsInCategory.length + ' Themen bekannt</div>';
    gridEl.appendChild(card);
  });

  var suggestedEl = document.getElementById('suggested-list');
  suggestedEl.innerHTML = '';
  var suggested = TOPICS.filter(isRecommendedNext);
  if (suggested.length === 0) {
    suggestedEl.innerHTML = '<span class="progress-caption">Noch keine Empfehlung...dafür müssen erst Voraussetzungen als bekannt/interessant markiert sein.</span>';
  } else {
    suggested.forEach(function (topic) {
      var chip = document.createElement('span');
      chip.className = 'suggested-chip';
      chip.textContent = topic.label;
      suggestedEl.appendChild(chip);
    });
  }
}


// Init

renderCourseGrid();
