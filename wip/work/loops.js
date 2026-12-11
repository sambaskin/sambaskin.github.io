// Silent looping clips (<video data-loop>) behave like GIFs: they play only
// while on screen, so the page stays light. With reduced motion turned on
// they stay paused on their still frame and show controls instead.
(function () {
	var vids = document.querySelectorAll('video[data-loop]');
	var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
	vids.forEach(function (v) {
		v.muted = true;
		v.loop = true;
		v.playsInline = true;
		if (reduce) { v.controls = true; }
	});
	if (reduce || !('IntersectionObserver' in window)) return;
	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (e) {
			if (e.isIntersecting) { e.target.play().catch(function () {}); }
			else { e.target.pause(); }
		});
	}, { threshold: 0.25 });
	vids.forEach(function (v) { io.observe(v); });
})();
