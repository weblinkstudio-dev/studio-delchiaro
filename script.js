
        // Cole aqui as URLs/data-URIs das fotos reais: chaves hero, noiva, sobre, s0..s5, g0..g5
        var IMG = {
            g0: "images/portfolio-noiva-01.png",
            g1: "images/portfolio-noiva-02.png",
            g2: "images/portfolio-noiva-03.png",
            g3: "images/portfolio-noiva-04.png",
            g4: "images/portfolio-noiva-05.png",
            g5: "images/portfolio-noiva-06.png",
            noiva: "images/maquiagem-noiva-editorial-vinho.jpg",
            hero: "images/maquiagem-noiva-buque-goiania.jpg",
            s0: "images/noiva.png",
            s1: "images/debutante.png",
            s2: "images/formanda.png",
            s3: "images/maquiagem%20social.png",
            s4: "images/auto-maquiagem.png",
            s5: "images/atendimento%20personalizado.png"
        };
        var SV = [["Noiva", "a"], ["Debutante", ""], ["Formanda", ""], ["Maquiagem Social", "b"], ["Automaquiagem", ""], ["Atendimento Personalizado", ""]];
        var G = [["Noivas", "big"], ["Debutantes", ""], ["Sociais", ""], ["Sociais", "tall"], ["Editorial", ""], ["Editorial", ""]];
        var $ = function (s) {return document.querySelector(s)};
        function ph(k, l) {return '<div class="ph' + (IMG[k] ? ' has' : '') + '" data-k="' + k + '" data-l="' + l + '"></div>'}
        $('#sg').innerHTML = SV.map(function (s, i) {return '<a class="card ' + (i == 0 ? 'a' : '') + '" href="https://wa.me/556292033007" target="_blank" rel="noopener">' + ph('s' + i, 'Foto: ' + s[0]) + '<h3>' + s[0] + '</h3><span>Saiba mais →</span></a>'}).join('');
        $('#gal').innerHTML = G.map(function (g, i) {return '<div class="gi ' + g[1] + '" data-c="' + g[0] + '" data-i="' + i + '">' + ph('g' + i, 'Foto: ' + g[0]) + '<i>' + g[0] + ' ⌕</i></div>'}).join('');
        document.querySelectorAll('.ph[data-k]').forEach(function (e) {var u = IMG[e.dataset.k]; if (u) {e.style.backgroundImage = 'url(' + u + ')'; e.classList.add('has')} });
        // filtros
        $('#fl').onclick = function (e) {
            var f = e.target.dataset.f; if (!f) return; document.querySelectorAll('#fl button').forEach(function (b) {b.classList.toggle('on', b === e.target)});
            document.querySelectorAll('.gi').forEach(function (g) {g.classList.toggle('h', f != 'all' && g.dataset.c != f)});
            document.querySelectorAll('.gi:not(.h)').forEach(function (g, i) {g.classList.remove('big', 'tall'); if (f == 'all') g.classList.add(G[g.dataset.i][1])});
            if (f != 'all') {var v = document.querySelectorAll('.gi:not(.h)'); if (v[0]) v[0].classList.add('big')}
        }
        // lightbox
        var cur = 0; function vis() {return [].slice.call(document.querySelectorAll('.gi:not(.h)'))}
        function show(n) {var v = vis(); cur = (n + v.length) % v.length; var k = v[cur].querySelector('.ph').dataset.k, u = IMG[k]; var li = $('#li'); li.style.backgroundImage = u ? 'url(' + u + ')' : ''; li.dataset.l = v[cur].dataset.c}
        $('#gal').onclick = function (e) {var g = e.target.closest('.gi'); if (!g) return; $('#lb').classList.add('on'); show(vis().indexOf(g))}
        $('#lc').onclick = function () {$('#lb').classList.remove('on')}; $('#lp').onclick = function () {show(cur - 1)}; $('#ln').onclick = function () {show(cur + 1)};
        document.onkeydown = function (e) {if (!$('#lb').classList.contains('on')) return; if (e.key == 'Escape') $('#lb').classList.remove('on'); if (e.key == 'ArrowLeft') show(cur - 1); if (e.key == 'ArrowRight') show(cur + 1)};
        // Depoimentos demonstrativos: substitua por avaliações reais antes de publicar.
        var T = [
            ["“A Thássany foi incrível! Me deixou super tranquila, o resultado ficou muito além do que eu esperava!”", "Mariana Costa", "images/depoimentos/cliente-depoimento.jpg"],
            ["“Atendimento cuidadoso e maquiagem perfeita do início ao fim.”", "Isabela Martins", "images/depoimentos/cliente-depoimento1.jpg"],
            ["“Me senti linda e confiante no meu grande dia.”", "Camila Rocha", "images/depoimentos/cliente-depoimento2.jpg"],
            ["“A maquiagem ficou impecável nas fotos e continuou linda até o fim da festa!”", "Beatriz Almeida", "images/depoimentos/cliente-depoimento3.jpg"],
            ["“A Thássany entendeu exatamente o que eu queria. Me senti linda e confortável!”", "Júlia Ferreira", "images/depoimentos/cliente-depoimento4.jpg"],
            ["“Foi tudo muito atencioso e especial. A produção combinou perfeitamente comigo!”", "Fernanda Lima", "images/depoimentos/cliente-depoimento5.jpg"],
            ["“Amei o resultado! A maquiagem durou a noite toda e me senti super confiante.”", "Larissa Mendes", "images/depoimentos/cliente-depoimento6.jpg"]
        ], ti = -1, sqAnimation = null, sqToken = 0;
        $('#dt').innerHTML = '<button class="prev" aria-label="Anterior">‹</button>' + T.map(function (_, i) {return '<b data-i="' + i + '"></b>'}).join('') + '<button class="nx" aria-label="Próximo">›</button>';
        function sq(i, direction) {
            if (i == ti) return;
            var previous = ti, dir = direction === undefined ? (i > previous ? 1 : -1) : direction;
            ti = i;
            var token = ++sqToken, q = $('#qt'), card = $('.q');
            if (sqAnimation) sqAnimation.cancel();
            q.style.opacity = 0;
            function update() {
                if (token != sqToken) return;
                q.textContent = T[i][0];
                $('#qn').textContent = T[i][1];
                var avatar = $('.who .ph');
                avatar.style.backgroundImage = 'url("' + T[i][2] + '")';
                avatar.setAttribute('aria-label', 'Foto de ' + T[i][1]);
                q.style.opacity = 1;
            }
            if (previous < 0 || dir == 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
                update();
            } else {
                var outX = dir > 0 ? -36 : 36, inX = -outX;
                sqAnimation = card.animate(
                    [{transform: 'translateX(0)', opacity: 1}, {transform: 'translateX(' + outX + 'px)', opacity: 0}],
                    {duration: 180, easing: 'ease-in'}
                );
                sqAnimation.onfinish = function () {
                    if (token != sqToken) return;
                    update();
                    sqAnimation = card.animate(
                        [{transform: 'translateX(' + inX + 'px)', opacity: 0}, {transform: 'translateX(0)', opacity: 1}],
                        {duration: 360, easing: 'cubic-bezier(.22,.61,.36,1)'}
                    );
                };
            }
            document.querySelectorAll('#dt b').forEach(function (b, j) {b.classList.toggle('on', j == i)});
        }
        $('#dt').onclick = function (e) {if (e.target.dataset.i !== undefined) sq(+e.target.dataset.i); if (e.target.classList.contains('prev')) sq((ti + T.length - 1) % T.length, -1); if (e.target.classList.contains('nx')) sq((ti + 1) % T.length, 1)}; sq(0, 0); setInterval(function () {sq((ti + 1) % T.length, 1)}, 7000);
        var sx = 0, qb = document.querySelector('.q'); qb.ontouchstart = function (e) {sx = e.touches[0].clientX}; qb.ontouchend = function (e) {var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) sq((ti + (d < 0 ? 1 : T.length - 1)) % T.length, d < 0 ? 1 : -1)};
        // header, menu, reveal, parallax, cursor
        var hd = $('#hd'), hp = $('.hero .ph'); addEventListener('scroll', function () {hd.classList.toggle('s', scrollY > 40); if (innerWidth > 640 && scrollY < 900) hp.style.backgroundPosition = '78% ' + Math.min(scrollY * .02, 12) + '%'}, {passive: true});
        $('#bb').onclick = function () {$('#mn').classList.toggle('open')}; $('#mn').onclick = function () {$('#mn').classList.remove('open')};
        var io = new IntersectionObserver(function (es) {es.forEach(function (e) {if (e.isIntersecting) {e.target.classList.add('in'); io.unobserve(e.target)} })}, {threshold: .12});
        document.querySelectorAll('.rv').forEach(function (e) {io.observe(e)});
        var c = $('#cur'), x = 0, y = 0, cx = 0, cy = 0; addEventListener('mousemove', function (e) {x = e.clientX; y = e.clientY; var t = e.target; c.className = t.closest('.gi') ? 'big' : t.closest('a,button') ? 'bt' : ''});
        (function l() {cx += (x - cx) * .18; cy += (y - cy) * .18; c.style.transform = 'translate(' + (cx - c.offsetWidth / 2) + 'px,' + (cy - c.offsetHeight / 2) + 'px)'; requestAnimationFrame(l)})();
    