// Single source of truth for the work subpages.
// Edit this list to add, rename, reorder or hide a page; the WORK dropdown in
// every header and the Previous/Next links update automatically.
var WORK_PAGES = [
	{ file: 'welch-labs.html',          title: 'Welch Labs' },
	{ file: 'rabbit-hole.html',         title: 'Rabbit Hole' },
	{ file: 'ontra-mobility.html',      title: 'Ontra Mobility' },
	{ file: 'ontra-launch-video.html',  title: 'Ontra Mobility Launch Video', hidden: true }, // on the Ontra page for now
	{ file: 'paper-animation.html',     title: 'Paper Animation', hidden: true }, // until Q.E.D is out
	{ file: 'ajc-social.html',          title: 'The Atlanta Journal-Constitution' },
	{ file: '3484-promo-videos.html',   title: '3484 Magazine' },
	{ file: 'city-animations.html',     title: 'Personal Work' }
];

(function () {
	// Links are relative to this script's folder, so it works from / and /work/
	var base = document.currentScript.src.replace(/[^\/]*$/, '');
	var current = location.pathname.split('/').pop() || '';
	var visible = WORK_PAGES.filter(function (p) { return !p.hidden || p.file === current; });

	function link(p, attrs, html) {
		var a = document.createElement('a');
		a.href = base + p.file;
		for (var k in attrs) a.setAttribute(k, attrs[k]);
		a.innerHTML = html;
		return a;
	}

	// WORK dropdown list
	document.querySelectorAll('[data-subnav]').forEach(function (nav) {
		nav.innerHTML = '';
		visible.forEach(function (p) {
			var a = link(p, {}, '');
			a.textContent = p.title;
			if (p.file === current) a.className = 'active';
			nav.appendChild(a);
		});
	});

	// Previous / Next
	var i = visible.findIndex(function (p) { return p.file === current; });
	document.querySelectorAll('[data-pager]').forEach(function (nav) {
		nav.innerHTML = '';
		if (i < 0) return;
		var prev = visible[i - 1], next = visible[i + 1];
		if (prev) nav.appendChild(link(prev, {}, '<span>Previous</span>← ' + prev.title));
		if (next) nav.appendChild(link(next, { 'class': 'right' }, '<span>Next</span>' + next.title + ' →'));
	});
})();
