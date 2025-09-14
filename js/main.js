/*
=====================================================
== CÓDIGO DE LA PLANTILLA "VITOUR/TRAVELER" ==
=====================================================
*/
(function ($) {
    "use strict";
    
    // Sticky Navbar
    $(window).scroll(function () {
        const navBar = $('.nav-bar');
        const mobileButton = $('#mobile-menu-button');

        if ($(this).scrollTop() > 45) {
            navBar.addClass('nav-sticky').removeClass('absolute');
            mobileButton.addClass('scrolled');
        } else {
            navBar.removeClass('nav-sticky').addClass('absolute');
            mobileButton.removeClass('scrolled');
        }
    });
    
    // Back to top button
    // (Se tuvo que mover esta funcionalidad fuera del closure de jQuery para que no interfiera con el scroll del menú)
    
})(jQuery);


/*
=====================================================
== CÓDIGO DEL PORTAL DE TURISMO (FUNCIONALIDAD) ==
=====================================================
*/
document.addEventListener('DOMContentLoaded', function () {
	
	// ======================================================
    // ===== NUEVO: LÓGICA PARA EL EFECTO DE ESCRITURA ======
    // ======================================================
    const typedTextSpan = document.getElementById("typed-text");
    const wordsToType = ["EL META"]; 

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = wordsToType[wordIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000); 
        } 
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % wordsToType.length;
            setTimeout(typeEffect, 500);
        } 
        else {
            const typingSpeed = isDeleting ? 100 : 200;
            setTimeout(typeEffect, typingSpeed);
        }
    }

    if (typedTextSpan) {
        setTimeout(typeEffect, 1000);
    }
    
    // ======================================================
    // == CÓDIGO DEL NUEVO MENÚ LATERAL DESLIZANTE ==
    // ======================================================
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const closeSideMenuButton = document.getElementById('close-side-menu-button');
    const sideMenu = document.getElementById('side-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const sideMenuLinks = document.querySelectorAll('.side-menu-link');

    function toggleMenu() {
        mobileMenuButton.classList.toggle('open');
        sideMenu.classList.toggle('open');
        menuOverlay.classList.toggle('hidden');
        menuOverlay.classList.toggle('opacity-0');
        document.body.classList.toggle('overflow-hidden');
    }

    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMenu);
    }
    
    if (closeSideMenuButton) {
        closeSideMenuButton.addEventListener('click', toggleMenu);
    }

    if (menuOverlay) {
        menuOverlay.addEventListener('click', toggleMenu);
    }
    
    sideMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (sideMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    document.getElementById('calendario-button-side')?.addEventListener('click', (e) => { e.preventDefault(); abrirModal(calendarioModalContainer); });
    document.getElementById('rutas-button-side')?.addEventListener('click', abrirModalRutas);

    // ===== Lógica de Scroll Spy para el menú =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    const activateMenuLink = () => {
        let index = sections.length;
        while(--index && window.scrollY + 100 < sections[index].offsetTop) {}
        
        navLinks.forEach((link) => link.classList.remove('active'));
        if (navLinks[index]) {
             navLinks[index].classList.add('active');
        }
    };
    
    activateMenuLink();
    window.addEventListener('scroll', activateMenuLink);
    
    // ===== Back to top button (movido aquí) =====
     $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 500, 'swing');
        return false;
    });


    // ======================================================
    // ===== DATOS DE LA APLICACIÓN =========================
    // ======================================================

    const iconos = { 
        Naturaleza: { svg: `<i class="fa fa-tree text-white"></i>`, color: '#16a34a' }, 
        Cultura: { svg: `<i class="fa fa-landmark text-white"></i>`, color: '#d97706' }, 
        Religioso: { svg: `<i class="fa fa-church text-white"></i>`, color: '#2563eb' }, 
        Aventura: { svg: `<i class="fa fa-mountain text-white"></i>`, color: '#9333ea' }, 
        Default: { svg: `<i class="fa fa-map-marker-alt text-white"></i>`, color: '#6b7280' } 
    };
    
    const destinos = [ 
        { id: 7, municipio: 'Granada', nombre: 'Parque Principal Los Fundadores', categoria: 'Cultura', videoId: 'ddexbNAq8Rg', descripcionCorta: 'Punto central de la vida local y turística de Granada.', descripcionLarga: 'El Parque Principal Los Fundadores es uno de los lugares más representativos de Granada y un punto central de la vida local y turística. Es un escenario que invita a la reunión y al disfrute de la naturaleza, siendo un reflejo de la cultura llanera y parte importante del patrimonio histórico del municipio.', coords: [3.547222, -73.708611], imagenes: ['principalgranada1.webp', 'principalgranada2.webp', 'principalgranada3.webp', 'principalgranada4.webp', 'principalgranada5.webp' ], actividades: [ { texto: 'Paseo por el parque', icono: 'wind' }, { texto: 'Disfrutar de la naturaleza', icono: 'leaf' }, { texto: 'Espacio familiar', icono: 'users' }, { texto: 'Probar comida local en los alrededores', icono: 'coffee' }, { texto: 'Asistir a eventos culturales', icono: 'calendar-alt' } ] }, 
        { id: 8, municipio: 'Granada', nombre: 'Catedral Nuestra Señora del Carmen', categoria: 'Religioso', videoId: 'zScq0N8iHek', descripcionCorta: 'Iglesia moderna de 1987 con una icónica forma de cono.', descripcionLarga: 'La iglesia en el municipio de Granada, llamada Catedral de Nuestra Señora del Carmen, fue erigida en 1987. Destaca por su moderna forma de cono y su interior luminoso, siendo un lugar clave de encuentro para los feligreses y un referente de la comunidad.', coords: [3.547222, -73.708611], imagenes: ['iglesiagaranada1.webp', 'iglesiagaranada2.webp', 'iglesiagaranada3.webp', 'iglesiagaranada4.webp'], actividades: [ { texto: 'Admirar su arquitectura', icono: 'archway' }, { texto: 'Asistir a una celebración religiosa', icono: 'book-open' }, { texto: 'Tomar fotografías de su diseño cónico', icono: 'camera' }, { texto: 'Conocer su historia de construcción', icono: 'info-circle' }, { texto: 'Disfrutar de un momento de paz', icono: 'moon' } ] }, 
        { id: 9, municipio: 'Granada', nombre: 'Puente El Alcaraván', categoria: 'Cultura', videoId: 'tzRU1X8g3IE', descripcionCorta: 'Estructura metálica sobre el río Ariari con acceso a playas y vistas panorámicas.', descripcionLarga: 'El Puente El Alcaraván es un importante sitio turístico conocido por su estructura metálica que atraviesa el río Ariari. Ofrece vistas panorámicas y acceso a playas, además de ser el corazón del Festival de Verano cada enero. Su construcción facilitó el transporte de cosechas y la comunicación en la región.', coords: [3.54694, -73.7100], imagenes: ['puentealcaravan1.webp', 'puentealcaravan2.webp', 'puentealcaravan3.webp', 'puentealcaravan4.webp', 'puentealcaravan5.webp', 'puentealcaravan6.webp'], actividades: [ { texto: 'Disfrutar del Festival de Verano (Enero)', icono: 'sun' }, { texto: 'Vistas panorámicas', icono: 'camera' }, { texto: 'Recreación en la playa', icono: 'umbrella-beach' }, { texto: 'Pesca deportiva en el Río Ariari', icono: 'fish' }, { texto: 'Observar el atardecer sobre el río', icono: 'cloud-sun' } ] }, 
        { id: 38, municipio: 'Granada', nombre: 'Monumento El Colono', categoria: 'Cultura', videoId: 'aN4t3JOZc9Y', descripcionCorta: 'Escultura en bronce que rinde homenaje a los colonizadores de la región del Ariari.', descripcionLarga: 'El Monumento al Colono es una escultura en bronce de tamaño natural, hecha por el maestro César Vega en el año 2000, en homenaje a las personas que trabajaron y colonizaron la región del Ariari. Este monumento es un importante punto de referencia cultural para el municipio y se ubica en uno de sus accesos.', coords: [3.547222, -73.708611], imagenes: ['colono4.webp', 'colono1.webp', 'colono2.webp', 'colono3.webp'], actividades: [{ texto: 'Conocer la historia de la colonización', icono: 'book-open' }, { texto: 'Tomar fotografías del monumento', icono: 'camera' }, { texto: 'Reflexionar sobre el esfuerzo de los fundadores', icono: 'heart' }, { texto: 'Punto de partida para explorar Granada', icono: 'map-pin' }, { texto: 'Apreciar el arte de la escultura', icono: 'palette' }] }, 
        { id: 39, municipio: 'Granada', nombre: 'Parque La Paz y Reconciliación', categoria: 'Naturaleza', videoId: 'ircz0kSMOjA', descripcionCorta: 'Parque fundado en 2009 con atracciones para toda la familia e iluminación navideña.', descripcionLarga: 'Fundado en diciembre del 2009 y ubicado en la entrada del municipio (Carrera 13), este parque cuenta con cancha de fútbol, rodadero, columpios y cabañas para eventos. Es un lugar lleno de paz y naturaleza que se ilumina con luces navideñas cada diciembre.', coords: [3.558, -73.704], imagenes: ['parquepaz1.webp', 'parquepaz2.webp', 'parquepaz3.webp', 'parquepaz4.webp'], actividades: [{ texto: 'Disfrutar en familia', icono: 'users' }, { texto: 'Hacer ejercicio', icono: 'running' }, { texto: 'Ver luces navideñas (Diciembre)', icono: 'gift' }, { texto: 'Picnic en las zonas verdes', icono: 'shopping-basket' }, { texto: 'Juegos infantiles', icono: 'puzzle-piece' }] }, 
        { id: 34, municipio: 'San Martín', nombre: 'Parroquia San Martín de Tours', categoria: 'Religioso', descripcionCorta: 'Una de las iglesias más antiguas del Meta, con arquitectura en adobe y madera.', descripcionLarga: 'La Parroquia San Martín de Tours es una de las iglesias más antiguas del departamento del Meta. Su arquitectura en adobe y madera le confiere una gran importancia histórica. En su interior se puede apreciar el esplendor de su hermoso maderamen y un nuevo piso que conserva sus características originales. Este templo de estilo colonial es conocido por ser espiritual y acogedor, brindando un ambiente de paz. Su ubicación en el parque central lo convierte en un punto de referencia para los visitantes.', coords: [3.6934, -73.6947], imagenes: ['parroquiasanmartin1.webp', 'parroquiasanmartin2.webp', 'parroquiasanmartin3.webp', 'parroquiasanmartin4.webp', 'parroquiasanmartin5.webp'], actividades: [{ texto: 'Admirar arquitectura histórica', icono: 'landmark' }, { texto: 'Turismo religioso', icono: 'book-open' }, { texto: 'Fotografiar su estructura de madera', icono: 'camera' }, { texto: 'Conocer su declaratoria como patrimonio', icono: 'award' }, { texto: 'Asistir a las fiestas patronales', icono: 'calendar-alt' }] }, 
        { id: 35, municipio: 'San Martín', nombre: 'Mirador Turístico del Embrujo Llanero', categoria: 'Aventura', descripcionCorta: 'Antiguo tanque de agua convertido en un mirador con vistas de 360 grados.', descripcionLarga: 'Este espacio cultural y recreativo, inicialmente funcionaba como un tanque de agua metálico que suministraba líquido al municipio. Tras quedar en desuso, los sanmartineros decidieron convertirlo en un mirador y atractivo turístico, dado que el lugar posee una vista privilegiada de 360 grados. Hoy, es un espacio idóneo para presentaciones culturales, encuentros de gastronomía, mercados campesinos y más.', coords: [3.6995, -73.6908], imagenes: ['miradorturistico1.webp', 'miradorturistico2.webp', 'miradorturistico3.webp'], actividades: [{ texto: 'Disfrutar de la vista 360°', icono: 'eye' }, { texto: 'Eventos culturales y gastronomía', icono: 'utensils' }, { texto: 'Fotografía panorámica de San Martín', icono: 'camera' }, { texto: 'Observar el amanecer o atardecer', icono: 'cloud-sun' }, { texto: 'Identificar los puntos clave del pueblo', icono: 'map' }] }, 
        { id: 36, municipio: 'San Martín', nombre: 'Parque y Monumento al Cachacero', categoria: 'Cultura', descripcionCorta: 'Escultura que honra a los legendarios "cachaceros" en el Parque Los Fundadores.', descripcionLarga: 'Ubicado en el Parque Los Fundadores, el Monumento Al Cachacero está dedicado a un personaje emblemático de las cuadrillas de San Martín, que representan a las comunidades afrodescendientes. La escultura es una obra del artista Óscar Ernestor Leal que simboliza el espíritu y las tradiciones del pueblo. El parque es un punto de encuentro cultural y un sitio de esparcimiento familiar que exhibe la rica tradición de las cuadrillas, consideradas patrimonio cultural de la nación.', coords: [3.6915, -73.6980], imagenes: ['MonumentoAlCachacero1.webp', 'MonumentoAlCachacero2.webp', 'MonumentoAlCachacero3.webp', 'MonumentoAlCachacero4.webp', 'MonumentoAlCachacero5.webp'], actividades: [{ texto: 'Conocer la historia llanera', icono: 'book-open' }, { texto: 'Visitar el Parque Los Fundadores', icono: 'map-pin' }, { texto: 'Fotografiar la escultura', icono: 'camera' }, { texto: 'Aprender sobre las cuadrillas', icono: 'theater-masks' }, { texto: 'Disfrutar de un espacio familiar', icono: 'users' }] }, 
        { id: 37, municipio: 'San Martín', nombre: 'Parque de las Leyendas', categoria: 'Cultura', descripcionCorta: 'Parque con esculturas y monumentos alusivos a las leyendas llaneras.', descripcionLarga: 'Ubicado en el Parque Principal, este lugar alberga monumentos que representan las leyendas y la cultura llanera. Entre ellas destacan: <br><br><strong>El Silbón:</strong> Un alma errante de seis metros que vaga por la llanura cargando los huesos de su padre. Su escalofriante silbido anuncia su presencia: si se escucha cerca, está lejos, pero si se escucha lejos, el peligro es inminente. <br><br><strong>Juan del Río:</strong> Un navegante solitario al que nunca se le ve el rostro. Los pescadores dicen que su presencia augura mala pesca, y para cambiar la suerte deben dejarle un tabaco en la orilla del río. <br><br><strong>Florentino y el Diablo:</strong> La leyenda de su contrapunteo es un referente del imaginario llanero, inmortalizada en los versos de Alberto Arvelo Torrealba.', coords: [3.6938, -73.6965], imagenes: ['ParqueLeyendas1.webp', 'ParqueLeyendas2.webp', 'ParqueLeyendas3.webp', 'ParqueLeyendas4.webp', 'ParqueLeyendas5.webp'], actividades: [{ texto: 'Descubrir leyendas locales', icono: 'ghost' }, { texto: 'Recorrer el parque principal', icono: 'wind' }, { texto: 'Fotografiar las esculturas', icono: 'camera' }, { texto: 'Leer las placas informativas', icono: 'info-circle' }, { texto: 'Disfrutar de un ambiente cultural', icono: 'users' }] }, 
        { id: 14, municipio: 'La Macarena', nombre: 'Caño Cristales', categoria: 'Naturaleza', videoId: 'P5erzCQXn2w', descripcionCorta: 'El "río de los siete colores", icono del turismo en la región.', descripcionLarga: 'El famoso río de los siete colores, icono del turismo en la región, su nombre se debe a las plantas acuáticas de la especie macarenia clavigera que cubren su lecho rocoso, creando vibrantes tonalidades rojas, rosas, amarillas, verdes y azules, especialmente durante la temporada de lluvias. Ubicado en el Parque Nacional Natural Sierra la Macarena en el departamento del Meta, Municipio la Macarena - vereda la Cachivera.', coords: [2.26416, -73.7944], imagenes: ['cañocristales1.webp', 'cañocristales2.webp', 'cañocristales3.webp', 'cañocristales4.webp', 'cañocristales5.webp'], actividades: [ { texto: 'Senderismo ecológico guiado', icono: 'leaf' }, { texto: 'Fotografía paisajística', icono: 'camera' }, { texto: 'Baños en piscinas designadas', icono: 'swimmer' }, { texto: 'Observación de la flora única', icono: 'spa' }, { texto: 'Visitas a miradores naturales', icono: 'eye' } ] }, 
        { id: 15, municipio: 'La Macarena', nombre: 'Raudal Angosturas', categoria: 'Naturaleza', videoId: 'mO2HoO0A5JA', descripcionCorta: 'Impresionante cañón de 3 km con vestigios arqueológicos y su Ciudad de Piedra.', descripcionLarga: 'Estrechamiento del Río Guayabero, impresionante cañón de 3 km, en la Sierra de la Macarena (Meta), con vestigios arqueológicos y su Ciudad de Piedra con sus formaciones rocosas espectaculares y paisajes geológicos. Ubicado En la vereda Bajo Raudal, aproximadamente a 21 kilómetros aguas arriba desde el casco urbano de la Macarena, navegando por el Rio Guauyabero.', coords: [2.5794, -72.8659], imagenes: ['raudal1.webp', 'raudal2.webp', 'raudal3.webp'], actividades: [{ texto: 'Navegar por el cañón', icono: 'anchor' }, { texto: 'Explorar la Ciudad de Piedra', icono: 'map-pin' }, { texto: 'Observar vestigios arqueológicos', icono: 'search' }, { texto: 'Fotografiar paisajes geológicos', icono: 'camera' }, { texto: 'Disfrutar del sonido del río', icono: 'volume-up' }] }, 
        { id: 40, municipio: 'La Macarena', nombre: 'Laguna del Silencio', categoria: 'Naturaleza', videoId: 'Bgm9Qu2D1Sg', descripcionCorta: 'Refugio natural ideal para el avistamiento de fauna en silenciosos viajes en canoa.', descripcionLarga: 'Refugio natural, ideal para avistamiento de fauna, rodeado de palmeras, aves y un silencio que vale la pena escuchar, como los viajes silenciosos en canoa. Ubicado. En la vereda la Cachivera, aproximadamente a 10 kilómetros del casco urbano de la Macareana Meta.', coords: [2.27, -73.80], imagenes: ['lagunasilencio1.webp', 'lagunasilencio2.webp', 'lagunasilencio3.webp'], actividades: [{ texto: 'Avistamiento de aves y fauna', icono: 'eye' }, { texto: 'Paseo en canoa', icono: 'life-ring' }, { texto: 'Escuchar los sonidos de la naturaleza', icono: 'microphone-alt' }, { texto: 'Fotografía de naturaleza', icono: 'camera' }, { texto: 'Conectar con un entorno de paz', icono: 'moon' }] }, 
        { id: 41, municipio: 'La Macarena', nombre: 'Río Guayabero', categoria: 'Naturaleza', videoId: 'UMToE4Wyj84', descripcionCorta: 'Navega y descubre tepuyes, arte rupestre y el delfín rosado de río.', descripcionLarga: 'Río colombiano, nace de la unión de los ríos Duda y Lozada en la Cordillera Oriental, es conocido por sus formaciones rocosas tipo tepuy, arte rupestre y por ser hábitat del delfín rosado de río. Ubicado. En los departamentos de Meta y Guaviare', coords: [2.1850, -73.789547], imagenes: ['Guayabero1.webp', 'Guayabero2.webp', 'Guayabero3.webp'], actividades: [{ texto: 'Avistar delfines rosados', icono: 'award' }, { texto: 'Observar arte rupestre', icono: 'pencil-alt' }, { texto: 'Navegación por el río', icono: 'anchor' }, { texto: 'Fotografiar los tepuyes', icono: 'camera' }, { texto: 'Aprender sobre el ecosistema fluvial', icono: 'book-open' }] }, 
        { id: 42, municipio: 'La Macarena', nombre: 'Parroquia Nuestra Señora de la Macarena', categoria: 'Religioso', videoId: 'rRFJicZdrI4', descripcionCorta: 'Lugar de culto erigido en 1965, ubicado en el parque principal.', descripcionLarga: 'Es un lugar de culto en la Macarena Meta, fue oficialmente erigida el 1 de mayo de 1965 por el obispo de la Arquidiócesis de Bogotá Monseñor Concha Córdoba y el primer párroco fue José Vicente Echeverry, se localiza enb el parque principal del municipio. Ubicada. En el municipio Macarena Meta, Barrio Centro- Carrera 9ª No. 4 – 98', coords: [2.183973, -73.787928], imagenes: ['iglesia1.webp', 'iglesia2.webp', 'iglesia3.webp'], actividades: [{ texto: 'Visitar el parque principal', icono: 'home' }, { texto: 'Conocer la historia religiosa local', icono: 'book-open' }, { texto: 'Asistir a misa', icono: 'users' }, { texto: 'Fotografiar la parroquia', icono: 'camera' }, { texto: 'Apreciar la arquitectura local', icono: 'archway' }] }, 
        { id: 43, municipio: 'La Macarena', nombre: 'Monumento La Diosa de la Macarena', categoria: 'Cultura', videoId: 'QZhgr4RDQKo', descripcionCorta: 'Figura de un mito local que explica los ciclos naturales de Caño Cristales.', descripcionLarga: 'Es una figura de un mito local de La Macarena, Meta, Colombia, era la esposa de un cacique indígena, que se enamoró de un hombre blanco y tuvo un hijo con él, lo que provocó la tristeza y la maldición de su esposo sobre ella. El cacique indígena la maldijo durante seis meses del año, lo que se relaciona con el periodo en que Caño Cristales se cierra a los turistas, entre diciembre y junio. Los Tiniguias y Guayaberos fueron dos tribus indígenas que por años habitaron, labraron y protegieron los territorios delimitados, este mito es una narración popular para entender los ciclos naturales de la región.', coords: [2.183625, -73.787923], imagenes: ['diosa1.webp', 'diosa2.webp', 'diosa3.webp'], actividades: [{ texto: 'Conocer el mito local', icono: 'comment-alt' }, { texto: 'Fotografiar el monumento', icono: 'camera' }, { texto: 'Aprender sobre las tribus Tiniguas y Guayaberos', icono: 'users' }, { texto: 'Entender la relación con Caño Cristales', icono: 'link' }, { texto: 'Disfrutar del arte público', icono: 'eye' }] }, 
        { id: 44, municipio: 'La Macarena', nombre: 'Aeropuerto Javier Noreña Valencia', categoria: 'Aventura', videoId: 'SmE6StzdWec', descripcionCorta: 'Conecta La Macarena con Bogotá, Medellín y Villavicencio.', descripcionLarga: 'El aeropuerto es conocido oficialmente como Aeropuerto de La Macarena, pero también se le refiere por su nombre popular, Aeropuerto Javier Noreña Valencia, como un tributo a su historia aérea y a la importancia de Noreña en la aviación llanera. Servicio regional: Este aeropuerto de carácter regional tiene la misión de conectar a La Macarena con otras regiones de Colombia, facilitando el acceso a la zona, incluyendo el inicio del recorrido hacia Caño Cristales. Tributo a la historia: La denominación Javier Noreña Valencia hace referencia a una figura histórica de la aeronáutica llanera. El nombre del aeropuerto es un reconocimiento al papel que jugaron pioneros como Javier Noreña en el desarrollo del transporte aéreo en la región.', coords: [2.183347, -73.787751], imagenes: ['aeropuerto1.webp', 'aeropuerto2.webp', 'aeropuerto3.webp', 'aeropuerto4.webp', 'aeropuerto5.webp'], actividades: [{ texto: 'Punto de llegada y partida', icono: 'paper-plane' }, { texto: 'Contactar agencias de viajes', icono: 'briefcase' }, { texto: 'Observar despegues y aterrizajes', icono: 'plane-departure' }, { texto: 'Conocer la historia de la aviación llanera', icono: 'book-open' }, { texto: 'Planificar tu aventura en La Macarena', icono: 'map' }] }, 
        { id: 45, municipio: 'La Macarena', nombre: 'Monumento a los Héroes Caídos', categoria: 'Cultura', videoId: '6XxgKwqVoTY', descripcionCorta: 'Monumento que honra la memoria de los héroes de las Fuerzas Militares.', descripcionLarga: 'Para honrar la memoria de los héroes caídos en combate de las Fuerzas Militares defendiendo la nación, se erigió en la Macarena Meta, mostrando la lista de nombres año a año, que refleja una disminución que tienen las Fuerzas Militares, haciendo la conmemoración del grito de la independencia en la Macarena Meta. Ubicado. En el Aeropuerto Javier Noreña Valencia del municipio de la Macarena Meta, Barrio Los cristales- Carrera 8 con Calle 8.', coords: [2.183664, -73.787040], imagenes: ['monumento1.webp', 'monumento2.webp', 'monumento3.webp'], actividades: [{ texto: 'Presentar respetos', icono: 'heart' }, { texto: 'Reflexionar sobre la historia', icono: 'shield-alt' }, { texto: 'Leer los nombres de los héroes', icono: 'list-ul' }, { texto: 'Conocer su ubicación en el aeropuerto', icono: 'map-pin' }, { texto: 'Momento de silencio y conmemoración', icono: 'clock' }] }, 
        { id: 55, municipio: 'Puerto Lopez', nombre: 'Obelisco Centro Geográfico del País', categoria: 'Cultura', videoId: 'IzkVxJd4kKk', descripcionCorta: 'Monumento en el Alto de Menegua que marca el centro geográfico de Colombia.', descripcionLarga: 'Inaugurado en 1993 en el Alto de Menegua, marca el centro geográfico de Colombia, el punto "ombligo" del país. Diseñado por el escultor Miguel Roa Iregui, es un monumento a la raza llanera. Sus quatro caras tienen un significado: el oriente marca el centro geográfico, la segunda refleja la tradición llanera, la tercera representa la riqueza étnica y biológica, y la última, el futuro. Hoy lo acompaña un mirador de 14 pisos y 43.5 metros de altura con vistas panorámicas de los Llanos Orientales.', coords: [4.0935, -72.9634], imagenes: ['obeliscoPuertoLopez1.webp', 'obeliscoPuertoLopez2.webp', 'obeliscoPuertoLopez3.webp'], actividades: [ { texto: 'Subir al mirador de 14 pisos', icono: 'eye' }, { texto: 'Disfrutar de vistas panorámicas', icono: 'sun' }, { texto: 'Conocer el "ombligo" de Colombia', icono: 'map-pin' }, { texto: 'Apreciar las figuras en terracota', icono: 'search' }, { texto: 'Fotografía del monumento', icono: 'camera' } ] },
        { id: 56, municipio: 'Puerto Lopez', nombre: 'Monumento al Canoero', categoria: 'Cultura', videoId: 'IlNuSq04B3s', descripcionCorta: 'Escultura en honor a la tradición pesquera de la región.', descripcionLarga: 'Creada por el maestro Álvaro Vásquez Sánchez en agosto de 1999, esta obra honra la tradición pesquera de la región. La escultura representa a un pescador arrojando una atarraya, un niño sosteniendo una vasija y una mujer remando, simbolizando la identidad y la riqueza pesquera de Puerto López. Es un punto de encuentro rodeado de áreas verdes, ideal para disfrutar de la naturaleza y la vida cotidiana de los llaneros.', coords: [4.0858, -72.9736], imagenes: ['canoero1.webp', 'canoero2.webp', 'canoero3.webp','canoero4.webp', 'canoero5.webp'], actividades: [ { texto: 'Apreciar el arte local', icono: 'eye' }, { texto: 'Capturar fotografías memorables', icono: 'camera' }, { texto: 'Descansar en las zonas verdes', icono: 'wind' }, { texto: 'Conocer la tradición pesquera', icono: 'fish' }, { texto: 'Punto de encuentro cultural', icono: 'users' } ] },
        { id: 57, municipio: 'Puerto Lopez', nombre: 'Parque Avestruces', categoria: 'Naturaleza', videoId: 'nHHs32uqg6A', descripcionCorta: 'Parque temático para interactuar con avestruces y disfrutar de experiencias educativas.', descripcionLarga: 'Inició en septiembre de 2009 como un criadero comercial y evolucionó a un parque temático. Ofrece experiencias educativas y recreativas como la alimentación de avestruces, gastronomía y artesanías relacionadas. Se encuentra ubicado en el kilómetro 68 vía Villavicencio-Puerto López, en la vereda La Balsa, dentro de la Bioreserva El Diamante.', coords: [4.1680, -73.4075], imagenes: ['ParqueAvestruces1.webp', 'ParqueAvestruces2.webp'], actividades: [ { texto: 'Alimentar avestruces', icono: 'hand-paper' }, { texto: 'Experiencias educativas', icono: 'book-open' }, { texto: 'Probar gastronomía relacionada', icono: 'utensils' }, { texto: 'Comprar artesanías', icono: 'shopping-cart' }, { texto: 'Disfrutar en la Bioreserva El Diamante', icono: 'leaf' } ] },
        { id: 58, municipio: 'Puerto Lopez', nombre: 'Parque Central de Puerto López', categoria: 'Cultura', videoId: 'zIvW76KoMdQ', descripcionCorta: 'Parque principal ligado a la fundación del municipio en 1935.', descripcionLarga: 'El municipio fue fundado el 1 de mayo de 1935. El parque central, ligado a su fundación, lleva el nombre del expresidente Alfonso López Pumarejo. Está ubicado entre las calles 5 y 6 con carreras 4 y 5 del barrio Abel Rey, siendo el corazón de la vida social del municipio y un lugar ideal para entender su historia.', coords: [4.0877, -72.9731], imagenes: ['ParquePuertoLopez1.webp', 'ParquePuertoLopez2.webp', 'ParquePuertoLopez3.webp'], actividades: [ { texto: 'Conocer la historia del municipio', icono: 'book-open' }, { texto: 'Observar la vida cotidiana local', icono: 'users' }, { texto: 'Paseo por el centro', icono: 'wind' }, { texto: 'Punto de partida para explorar', icono: 'map-pin' }, { texto: 'Fotografía', icono: 'camera' } ] },
        { id: 59, municipio: 'Puerto Lopez', nombre: 'Laguna La Venturosa', categoria: 'Naturaleza', videoId: 't_Q0aIdkuck', descripcionCorta: 'Reserva natural y cuerpo de agua para recreación y turismo de naturaleza.', descripcionLarga: 'Es un cuerpo de agua y una importante reserva natural, destacada por su riqueza en biodiversidad con flora y fauna diversas. Es un centro de recreación y turismo que atrae visitantes interesados en disfrutar de la naturaleza y actividades al aire libre como el kayak. Se encuentra en la vereda La Venturosa y es parte de la "Ruta Amanecer Llanero".', coords: [4.0533, -72.9691], imagenes: ['LagunaLaVenturosa1.webp', 'LagunaLaVenturosa2.webp', 'LagunaLaVenturosa3.webp', 'LagunaLaVenturosa4.webp', 'LagunaLaVenturosa5.webp'], actividades: [ { texto: 'Paseos en kayak', icono: 'life-ring' }, { texto: 'Observación de flora y fauna', icono: 'eye' }, { texto: 'Disfrutar de la naturaleza', icono: 'leaf' }, { texto: 'Actividades al aire libre', icono: 'sun' }, { texto: 'Fotografía de paisajes', icono: 'camera' } ] },
	    { id: 22, municipio: 'Puerto Gaitán', nombre: 'Monumento Puerta al Paraíso', categoria: 'Cultura', descripcionCorta: 'Obra de arte icónica de 43 metros de alto que da la bienvenida al municipio.', descripcionLarga: 'El Arco de Puerto Gaitán es una obra icónica en la entrada del municipio que representa un símbolo de bienvenida y orgullo. Con 43 metros de alto por 20 de largo, está hecho de concreto y metal, y adornado con elementos que representan la cultura y biodiversidad de la región, dándole un profundo significado histórico y cultural.', coords: [4.312072, -72.082951], imagenes: ['Puertaalparaiso1.webp', 'Puertaalparaiso2.webp', 'Puertaalparaiso3.webp'], actividades: [{ texto: 'Fotografía del monumento', icono: 'camera' }, { texto: 'Apreciar el paisaje urbano', icono: 'map' }, { texto: 'Punto de bienvenida a Puerto Gaitán', icono: 'door-open' }, { texto: 'Admirar la obra de 43 metros de altura', icono: 'arrows-alt-v' }, { texto: 'Observar los detalles culturales de la estructura', icono: 'search' }] }, 
        { id: 24, municipio: 'Puerto Gaitán', nombre: 'Observatorio Ambiental Malecón', categoria: 'Cultura', descripcionCorta: 'Espacio público emblemático para el turismo y recreación familiar en el corazón de la ciudad.', descripcionLarga: 'El Malecón Turístico, también conocido como Parque Malecón, es un espacio público emblemático diseñado para promover el turismo y la recreación familiar. Destaca por su diseño paisajístico y sus monumentos que honran la fauna local (tonina, cachama), al pescador y la reconciliación. Se ubica en el corazón de Puerto Gaitán.', coords: [4.313194, -72.077778], imagenes: ['ponal1.jpg', 'ponal2.jpg'], actividades: [{ texto: 'Paseo por el malecón', icono: 'wind' }, { texto: 'Avistamiento de aves', icono: 'eye' }, { texto: 'Actividad comercial y gastronómica', icono: 'shopping-cart' }, { texto: 'Ver los monumentos a la fauna local', icono: 'award' }, { texto: 'Disfrutar del paisaje del río', icono: 'sun' }] }, 
        { id: 29, municipio: 'Puerto Gaitán', nombre: 'Las Bocas del Manacacías', categoria: 'Naturaleza', descripcionCorta: 'Confluencia de tres ríos, ideal para el avistamiento de delfines rosados en verano.', descripcionLarga: 'Es el mágico punto de confluencia de los ríos Meta, Manacacías y Yucao. En verano (diciembre a febrero), es famoso por el avistamiento de delfines rosados (toninas) que suben por el río. Es una experiencia natural única para explorar la rica biodiversidad, ubicada a 10km o 10 minutos en lancha.', coords: [4.337583, -72.066278], imagenes: ['cañocristales1.webp', 'cañocristales2.webp'], actividades: [{ texto: 'Avistamiento de delfines rosados', icono: 'eye' }, { texto: 'Exploración de biodiversidad', icono: 'leaf' }, { texto: 'Paseos en lancha', icono: 'life-ring' }, { texto: 'Fotografiar la confluencia de los ríos', icono: 'camera' }, { texto: 'Disfrutar de la pesca', icono: 'fish' }] },
        { id: 46, municipio: 'Puerto Gaitán', nombre: 'Monumento a la Libertad', categoria: 'Cultura', descripcionCorta: 'Obra artística que simboliza la libertad, inspiración y esperanza.', descripcionLarga: 'Esta obra artística, elaborada en resina, fibra de vidrio y bronce por el escultor metense Rafael Miranda Reina, es la Estatua de la Libertad, un símbolo de libertad, inspiración y esperanza para la comunidad.', coords: [4.3120724, -72.0829509], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Tomar fotografías', icono: 'camera' }, { texto: 'Punto de encuentro cultural', icono: 'users' }, { texto: 'Avistamiento de aves en los alrededores', icono: 'feather-alt' }, { texto: 'Disfrutar del paisaje', icono: 'sun' }] },
        { id: 47, municipio: 'Puerto Gaitán', nombre: 'Parque Jorge Eliécer Gaitán', categoria: 'Cultura', descripcionCorta: 'Parque principal del municipio, nombrado en honor al político liberal.', descripcionLarga: 'El Parque Jorge Eliécer Gaitán es el parque principal de Puerto Gaitán. La historia del parque está ligada a la del propio municipio, que era conocido como "Majagüillal" hasta que Jorge Eliécer Gaitán visitó la zona en 1947. En su honor, el poblado fue renombrado en 1962. El parque es un punto central para la vida social y ha sido remodelado para servir como espacio de encuentro comunitario.', coords: [4.312972, -72.083556], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Esparcimiento y recreación', icono: 'wind' }, { texto: 'Fotografía', icono: 'camera' }, { texto: 'Avistamiento de aves', icono: 'feather-alt' }, { texto: 'Conocer la historia local', icono: 'book-open' }] },
        { id: 48, municipio: 'Puerto Gaitán', nombre: 'Parque Principal Guadalupe Salcedo', categoria: 'Cultura', descripcionCorta: 'Patrimonio histórico y cultural, sede del Festival Internacional de la Cachama.', descripcionLarga: 'El Parque Guadalupe Salcedo es un patrimonio histórico y cultural de Puerto Gaitán. Es el lugar de celebración de diferentes versiones del Festival Internacional de la Cachama, donde confluye la economía tradicional local. Guadalupe Salcedo, una figura histórica, nació en 1924 y fue asesinado en 1957.', coords: [4.312111, -72.079389], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Asistir al Festival de la Cachama', icono: 'award' }, { texto: 'Esparcimiento y paisajismo', icono: 'sun' }, { texto: 'Fotografía', icono: 'camera' }, { texto: 'Disfrutar de la economía local', icono: 'shopping-cart' }] },
        { id: 49, municipio: 'Puerto Gaitán', nombre: 'Monumento a Guadalupe Salcedo', categoria: 'Cultura', descripcionCorta: 'Monumento en honor a uno de los hombres más reconocidos del Llano.', descripcionLarga: 'Ubicado en la inspección de San Pedro de Arimena, a 69.5 km de Puerto Gaitán, este monumento alberga la tumba de Guadalupe Salcedo Unda, impulsor de la guerrilla liberal del Llano en los años 50. La obra, del artista Rafael Miranda, está elaborada en bronce, piedra muñeca, resina y fibra de vidrio. La figura de Salcedo es una leyenda en los llanos orientales.', coords: [4.606611, -71.613361], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Conocer la historia del Llano', icono: 'book-open' }, { texto: 'Fotografía del monumento', icono: 'camera' }, { texto: 'Esparcimiento y paisajismo', icono: 'sun' }, { texto: 'Punto de interés en la ruta a Puerto Carreño', icono: 'map-pin' }] },
        { id: 50, municipio: 'Puerto Gaitán', nombre: 'Centro de Convenciones Unuma', categoria: 'Cultura', descripcionCorta: 'Moderna estructura en guadua con diseño tipo maloca, para eventos y cultura.', descripcionLarga: 'El Centro de Convenciones Únuma es una estructura moderna diseñada por el reconocido arquitecto Simón Vélez. Inspirada en una maloca, tiene 36 metros de diámetro y está construida en guadua. Fue concebido para atraer eventos turísticos y culturales, dinamizando la economía local y reflejando la riqueza cultural y natural del Meta.', coords: [4.311472, -72.077389], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Asistir a eventos y convenciones', icono: 'calendar-alt' }, { texto: 'Admirar la arquitectura en guadua', icono: 'home' }, { texto: 'Fotografía', icono: 'camera' }, { texto: 'Avistamiento de aves', icono: 'feather-alt' }, { texto: 'Participar en actividades comerciales', icono: 'shopping-cart' }] },
        { id: 51, municipio: 'Puerto Gaitán', nombre: 'Playas sobre el Río Manacacías', categoria: 'Naturaleza', descripcionCorta: 'Destino natural para disfrutar del río, deportes acuáticos y el Festival de Verano.', descripcionLarga: 'Las playas sobre el río Manacacías en Puerto Gaitán son un destino destacado por sus paisajes naturales. La Playa Soplavientos es un lugar popular para disfrutar del río, practicar deportes acuáticos como el esquí, y observar delfines rosados (toninas) y aves. Aquí se celebra el Manacacías Festival de Verano.', coords: [4.313944, -72.075222], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Disfrutar del Festival de Verano', icono: 'sun' }, { texto: 'Practicar deportes acuáticos', icono: 'life-ring' }, { texto: 'Avistamiento de delfines y aves', icono: 'eye' }, { texto: 'Recreación y fotografía', icono: 'camera' }, { texto: 'Disfrutar de un día de playa', icono: 'umbrella-beach' }] },
        { id: 52, municipio: 'Puerto Gaitán', nombre: 'Puente Manacacías', categoria: 'Cultura', descripcionCorta: 'Imponente estructura vial que comunica el Meta con el Vichada.', descripcionLarga: 'Una imponente estructura vial de Puerto Gaitán, ubicada en la vía nacional que comunica con el departamento del Vichada y la zona de Campo Rubiales, siendo un punto clave para la conexión regional y el desarrollo.', coords: [4.312333, -72.076], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Fotografía de la estructura', icono: 'camera' }, { texto: 'Observar el paisaje del río', icono: 'sun' }, { texto: 'Avistamiento de aves', icono: 'feather-alt' }, { texto: 'Punto de referencia vial', icono: 'map-marked-alt' }] },
        { id: 53, municipio: 'Puerto Gaitán', nombre: 'Catedral María Madre de la Iglesia', categoria: 'Religioso', descripcionCorta: 'Tesoro arquitectónico de estilo llanero, inaugurado en 2016.', descripcionLarga: 'La Catedral María Madre de la Iglesia en Puerto Gaitán es un tesoro arquitectónico que destaca por su estilo llanero, fusionando concreto moldeado con texturas de madera. Su diseño sencillo permite la entrada de luz y aire fresco. Inaugurada en el año 2016, se ha convertido en un centro espiritual y arquitectónico en los Llanos Orientales, siendo un lugar de reflexión y paz.', coords: [4.313194, -72.089944], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Asistir a servicios religiosos', icono: 'book-open' }, { texto: 'Admirar la arquitectura llanera', icono: 'home' }, { texto: 'Fotografía y paisajismo', icono: 'camera' }, { texto: 'Disfrutar de un momento de paz espiritual', icono: 'moon' }] },
        { id: 54, municipio: 'Puerto Gaitán', nombre: 'Iglesia Central San José Obrero', categoria: 'Religioso', descripcionCorta: 'Parroquia fundada en 1961, un lugar de encuentro espiritual en el corazón de la ciudad.', descripcionLarga: 'La Parroquia San José Obrero, fundada en 1961, se ubica en el corazón de Puerto Gaitán. Es un lugar de encuentro espiritual que ha ganado el reconocimiento de los feligreses. A pesar de su tamaño modesto, el templo ofrece una experiencia acogedora, y sus misas llenas de paz permiten a los asistentes conectarse con su fe de una manera especial.', coords: [4.312694, -72.078528], imagenes: ['puerto_gaitan_placeholder.webp', 'puerto_gaitan_placeholder.webp'], actividades: [{ texto: 'Participar en la Eucaristía', icono: 'book-open' }, { texto: 'Conocer un sitio histórico-religioso', icono: 'award' }, { texto: 'Fotografía', icono: 'camera' }, { texto: 'Disfrutar de un momento espiritual', icono: 'moon' }] }
    ];
    const cuadrantes = [ { id: 1, nombre: 'Cuadrante #1', telefono: '3016558222', barrios: ['Primero de Junio', 'Camilo Torres', 'Antonio Ricaute', 'Centro', 'Montoya Pava', 'Jorge Eliecer Gaitán'] }, { id: 2, nombre: 'Cuadrante #2', telefono: '3214034629', barrios: ['El Estero', 'Villa Lid', 'Belén', 'Palma Real', 'Mangales', 'Makatoa 1-2', 'Popular Recreo', 'Portales San José', 'La Macarena', 'El Cortijo'] }, { id: 3, nombre: 'Cuadrante #3', telefono: '3016557945', barrios: ['Ciudad Florida', 'El Bosque', 'La Sabana', 'La Reserva', 'Paraiso 1,2,3', 'Caminos de San Felipe', 'Mega Colegio'] }, { id: 4, nombre: 'Cuadrante #4', telefono: '3016557775', barrios: ['Brisas del Ariari', 'Villa Unión', 'Nueva Granada 1y2', 'El Progreso', 'La Gloria', 'Brisas de Irique', 'El Colono', 'Bosques de Granada 1y2'] }, { id: 5, nombre: 'Cuadrante #5', telefono: '3016530165', barrios: ['Luis Carlos Riveros', 'La Trampa', 'Juan Bosco', 'Proyecto de Vivienda', 'Amparo', 'La Corocora', 'Las Delicias', 'Conj. Alcaraván', 'La Aurora', 'Simón Bolivar', 'El Silencio'] }, { id: 6, nombre: 'Cuadrante #6', telefono: '3208180841', barrios: ['Comunidad Esperanza', 'El Jardín', 'Bulevar 1y2 Colinas', 'Portal de la Pierdra', 'Villa Luz', 'Quintas del Trapiche', 'El Triunfo', 'Diamante', 'Ciudad Pedagógica'] }, { id: 7, nombre: 'Cuadrante #7', telefono: '3167584681', barrios: ['Sabanas de Iriqué', 'Villas de Granada', 'Villa Esperanza', 'Bonanza', 'Villa Olímpica', 'Villa Carmelita', 'Hospital', 'Villa San Juan'] }, { id: 8, nombre: 'Comandante Distrito #3', telefono: '3203062236', barrios: ['Contacto directo con el Comandante del Distrito de Policía No. 3.'], esComandante: true }, { id: 9, nombre: 'Comandante Estación Granada', telefono: '3134764629', barrios: ['Contacto directo con el Comandante de la Estación de Policía de Granada.'], esComandante: true } ];
    const events = { 0: [...Array.from({length:4},(_,i)=>({day:7+i,name:'IX Festival de Verano "La Perla del Ariari"',city:"Puerto Lleras",description:'Celebración a orillas del río Ariari con actividades culturales, deportivas y musicales para recibir el año nuevo en un ambiente festivo y natural.'})),...Array.from({length:3},(_,i)=>({day:27+i,name:"Festival de Verano Chica, Sol y Playa Río Meta",city:"Puerto López",description:"Un evento lleno de sol, arena y diversión en las playas del río Meta, con concursos, conciertos y actividades recreativas para toda la familia."})),...Array.from({length:3},(_,i)=>({day:8+i,name:"Festival Agropecuario y del Retorno",city:"San Juanito",description:"Fiesta que celebra las raíces campesinas y da la bienvenida a los hijos del pueblo. Incluye exposiciones ganaderas, mercados campesinos y joropo."})),...Array.from({length:4},(_,i)=>({day:7+i,name:"XVI Festival de Verano y XI Travesía por el Río Ariari",city:"Granada",description:"Combina la emoción de una travesía náutica por el imponente río Ariari con un vibrante festival de verano que incluye música, gastronomía y cultura llanera."})),...Array.from({length:3},(_,i)=>({day:7+i,name:"XXI Festival de la Payara",city:"Puerto López",description:"Torneo de pesca deportiva centrado en la captura de la payara, una especie icónica de la región. Atrae a pescadores nacionales e internacionales."})),{day:"all",name:"Festival de Verano",city:"Puerto Gaitán",description:"Considerado uno de los festivales de verano más grandes de Colombia, a orillas del río Manacacías, con artistas de talla mundial, deportes náuticos y una masiva asistencia."} ,...Array.from({length:3},(_,i)=>({day:3+i,name:"Festival de Río y Playa",city:"Cabuyaro",description:"Un festival para disfrutar de las playas del río Meta con música, baile, gastronomía local y actividades recreativas para empezar el año."})),{day:"all",name:"Expomalocas 2025",city:"Villavicencio",description:"La feria agroindustrial y ganadera más importante de la Orinoquía.  Es una vitrina para el sector agropecuario, con exposiciones equinas, bovinas, coleo y una gran muestra comercial y cultural."}],1:[...Array.from({length:3},(_,i)=>({day:23+i,name:"1er Encuentro Deportivo y Turístico del Río Duda",city:"Mesetas",description:"Evento que promueve el turismo de naturaleza y aventura en el río Duda, con competencias deportivas y actividades de integración comunitaria."})),...Array.from({length:2},(_,i)=>({day:24+i,name:"Festival de Verano 2025",city:"La Macarena",description:"Celebración a las puertas de la Amazonía, aprovechando las playas del río Guayabero para ofrecer un espacio de música, cultura y turismo."})),{day:"all",name:"Festival de Verano en el Río Guéjar",city:"Vista Hermosa",description:"Un festival que destaca la belleza del río Guéjar y sus paisajes, con actividades de ecoturismo, conciertos y muestras culturales."},{day:"all",name:"Festival de Loma Linda",city:"Puerto Lleras",description:"Fiesta tradicional que resalta la cultura y las costumbres de esta inspección, con música llanera, baile y gastronomía típica."},{day:"all",name:"Feria Agrícola Ganadera y Cultural de la Cordillera",city:"El Calvario",description:"Un evento que muestra la riqueza agrícola y ganadera de la zona montañosa del Meta, promoviendo los productos locales y las tradiciones campesinas."}],2:[...Array.from({length:2},(_,i)=>({day:23+i,name:"Festival de Turismo Río y Playa Las Termales de Guaicaramo",city:"Barranca de Upía",description:"Un festival único que combina el disfrute de las playas del río Upía con las relajantes aguas termales de Guaicaramo, ofreciendo una experiencia turística completa."})),...Array.from({length:3},(_,i)=>({day:1+i,name:"Festival Cultural y Turístico de Verano",city:"Puerto Concordia",description:"Celebración del verano con una variada programación cultural que incluye música, danza, comparsas y actividades deportivas a orillas del río Ariari."})),{day:23,name:"Feria de la Mujer Emprendedora",city:"Fuente de Oro",description:"Espacio dedicado a visibilizar y apoyar el talento y los emprendimientos de las mujeres de la región, con muestras de productos y servicios."} ,...Array.from({length:5},(_,i)=>({day:21+i,name:"Encuentro Mundial de la Vaquería",city:"Cumaral",description:"Reúne a los mejores vaqueros de Colombia y el mundo en competencias de trabajo de llano, mostrando la destreza y tradición de la cultura llanera. "})),{day:"all",name:"Encuentro Cultural y Artesanal",city:"Mesetas",description:"Muestra de las tradiciones artesanales y culturales de Mesetas, un espacio para que los artesanos locales exhiban y vendan sus creaciones."},{day:"all",name:"Semana Santa en el Llano",city:"Villavicencio",description:"La capital del Meta se convierte en un epicentro de fe y tradición con procesiones, eventos religiosos y una oferta turística especial para la Semana Mayor."},{day:"all",name:"Feria Agroindustrial y Artesanal",city:"Barranca de Upía",description:"Feria que impulsa los productos agroindustriales y las artesanías locales, destacando la palma como un recurso importante de la región."} ,...Array.from({length:3},(_,i)=>({day:22+i,name:"9° Festival Intercultural de la Yuca Brava",city:"Puerto López - Resguardo Indígena",description:"Una celebración de las culturas indígenas de la región, centrada en la yuca brava y sus derivados, como el casabe y el mañoco. Incluye rituales, danzas y gastronomía ancestral."}))],9:[...Array.from({length:5},(_,i)=>({day:13+i,name:"Festival del Retorno",city:"Acacías",description:"Una de las fiestas más emblemáticas del Meta, que rinde homenaje a los acacireños y atrae a miles de visitantes con su famoso Joropódromo, artistas de primer nivel y una gran feria."})),{day:17,name:"Torneo Internacional del Joropo",city:"Villavicencio",description:"El evento más importante del folclor llanero.  Reúne a los mejores músicos, compositores y bailarines de joropo de Colombia y Venezuela en un espectáculo de talento y pasión por la cultura llanera."} ,...Array.from({length:6},(_,i)=>({day:17+i,name:"XXIX Festival de la Cosecha Llanera",city:"Granada",description:"Celebración que rinde tributo a la abundancia agrícola del Ariari. Desfiles de carrozas adornadas con productos de la tierra, reinados y música llanera son sus principales atractivos."}))],10:[...Array.from({length:5},(_,i)=>({day:7+i,name:"56 Festival Internacional, Folclórico y Turístico del Llano",city:"San Martín",description:'Famoso por sus "Cuadrillas de San Martín", una impresionante coreografía ecuestre que recrea las batallas entre moros y cristianos. Es el festival más antiguo del Meta y Patrimonio Cultural de la Nación.'}))],11:[...Array.from({length:3},(_,i)=>({day:13+i,name:"Festival Turístico y Folclórico Ruta del Atardecer Llanero",city:"Acacías",description:"Un festival que despide el año con la belleza de los atardeceres de Acacías, acompañado de música, folclor y la calidez de su gente."})),{day:"all",name:"Festival y Reinado Nacional de la Sal",city:"Restrepo",description:'Restrepo, conocido como la "Capital Salinera del Meta", celebra este festival en honor a su principal recurso mineral, con un reinado que atrae candidatas de todo el país.'}]};

    // ===== VARIABLES GLOBALES E INICIALIZACIÓN =====
    let mainMapMarkers = L.markerClusterGroup();
    let userLocation = null;
    let miRuta = [];
    let rutaMapInstance = null;
    let rutaControl = null;

    const calendarioButton = document.getElementById('calendario-button');
    const calendarioButtonMobile = document.getElementById('calendario-button-mobile');
    const calendarioButtonFooter = document.getElementById('footer-calendario-btn');
    const calendarioModalContainer = document.getElementById('calendario-modal-container');
    const closeCalendarioModalButton = document.getElementById('close-calendario-modal-button');

    const rutasButton = document.getElementById('rutas-button');
    const rutasButtonMobile = document.getElementById('rutas-button-mobile');
    const rutasButtonFooter = document.getElementById('footer-rutas-btn');
    const rutasModalContainer = document.getElementById('rutas-modal-container');
    const closeRutasModalButton = document.getElementById('close-rutas-modal-button');
    
    const rutaCounter = document.getElementById('ruta-counter');
    const rutaList = document.getElementById('ruta-list');
    const calcularRutaBtn = document.getElementById('calcular-ruta-btn');
    const rutaSummary = document.getElementById('ruta-summary');

    // ===== FUNCIONES DE AYUDA =====
    function crearIconoPersonalizado(categoria) {
        const iconData = iconos[categoria] || iconos.Default;
        return L.divIcon({ html: `<div class="custom-div-icon" style="background-color: ${iconData.color};">${iconData.svg}</div>`, className: '', iconSize: [32, 32], iconAnchor: [16, 16] });
    }

    // ===== LÓGICA PARA MODALES PRINCIPALES =====
    function abrirModal(modalContainer) {
        if (!modalContainer) return;
        modalContainer.classList.remove('modal-hidden');
        modalContainer.classList.add('modal-visible');
    }
    
    function cerrarModal(modalContainer) {
        if (!modalContainer) return;
        modalContainer.classList.add('modal-hidden');
        modalContainer.classList.remove('modal-visible');
    }

    function abrirModalRutas(e) {
        if(e) e.preventDefault();
        abrirModal(rutasModalContainer);
        initializeRutasFeature();
        renderizarListaRuta();
        renderizarMapaRutaConMarcadores();
    }

    // Event Listeners para Modales
    [calendarioButton, calendarioButtonMobile, calendarioButtonFooter].forEach(btn => {
        if(btn) btn.addEventListener('click', (e) => { e.preventDefault(); abrirModal(calendarioModalContainer); });
    });
    if(closeCalendarioModalButton) closeCalendarioModalButton.addEventListener('click', () => cerrarModal(calendarioModalContainer));
    if(calendarioModalContainer) calendarioModalContainer.addEventListener('click', (e) => { if (e.target === calendarioModalContainer) cerrarModal(calendarioModalContainer); });

    [rutasButton, rutasButtonMobile, rutasButtonFooter].forEach(btn => {
        if(btn) btn.addEventListener('click', abrirModalRutas);
    });
    if(closeRutasModalButton) closeRutasModalButton.addEventListener('click', () => cerrarModal(rutasModalContainer));

    // ===== LÓGICA "MI RUTA PERSONALIZADA" =====
    function cargarRutaGuardada() {
        const rutaGuardada = localStorage.getItem('miAventuraMeta');
        miRuta = rutaGuardada ? JSON.parse(rutaGuardada) : [];
        actualizarInterfazDeRuta();
    }
    function guardarRuta() { localStorage.setItem('miAventuraMeta', JSON.stringify(miRuta)); }

    function actualizarInterfazDeRuta() {
        if (rutaCounter) {
            rutaCounter.textContent = miRuta.length;
            rutaCounter.classList.toggle('visible', miRuta.length > 0);
        }
        if (calcularRutaBtn) {
            calcularRutaBtn.disabled = miRuta.length < 1;
        }
        document.querySelectorAll('.add-to-route-btn').forEach(btn => {
            const id = parseInt(btn.dataset.id);
            const enRuta = miRuta.includes(id);
            btn.innerHTML = enRuta ? `<i class="fa fa-check"></i>` : `<i class="fa fa-plus"></i>`;
            btn.classList.toggle('in-route', enRuta);
        });
    }

    function manejarClickEnAnadirARuta(id) {
        const index = miRuta.indexOf(id);
        if (index > -1) {
            miRuta.splice(index, 1);
        } else {
            miRuta.push(id);
        }
        guardarRuta();
        actualizarInterfazDeRuta();
    }
    
    function renderizarListaRuta(routeData = null) {
        if (!rutaList) return;
        rutaList.innerHTML = '';
        const destinosEnRuta = miRuta.map(id => destinos.find(d => d.id === id)).filter(Boolean);

        if (destinosEnRuta.length === 0) {
            rutaList.innerHTML = `<li class="text-center text-gray-500 p-4">Añade destinos para crear tu ruta.</li>`;
            if (rutaSummary) rutaSummary.textContent = "Tu itinerario está vacío.";
            return;
        }

        destinosEnRuta.forEach((destino, index) => {
            const li = document.createElement('li');
            li.className = 'bg-white p-3 rounded-lg shadow-sm flex items-center justify-between';
            let distanceInfo = '';
            if (routeData && routeData.routes && routeData.routes[0] && index < routeData.routes[0].legs.length) {
                const leg = routeData.routes[0].legs[index];
                const legDistance = (leg.distance / 1000).toFixed(1);
                distanceInfo = `<span class="text-sm font-semibold text-blue-600 mt-1 block">Siguiente tramo: ${legDistance} km</span>`;
            }
            li.innerHTML = `
                <div class="flex items-center space-x-3">
                    <div class="w-16 h-16 rounded-md flex items-center justify-center" style="background-color:${(iconos[destino.categoria]||iconos.Default).color}">
                        ${(iconos[destino.categoria]||iconos.Default).svg}
                    </div>
                    <div>
                        <p class="font-bold text-dark">${destino.nombre}</p>
                        <p class="text-sm text-gray-500">${destino.municipio}</p>
                        ${distanceInfo}
                    </div>
                </div>
                <button class="remove-from-route-btn text-red-500 hover:text-red-700 p-2" data-id="${destino.id}">
                    <i class="fa fa-trash-alt"></i>
                </button>`;
            rutaList.appendChild(li);
        });
    }

    function renderizarMapaRutaConMarcadores() {
        if (!document.getElementById('ruta-map')) return;
        if (!rutaMapInstance) {
            rutaMapInstance = L.map('ruta-map').setView([3.4, -73.0], 7);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(rutaMapInstance);
        }
        if(rutaControl) {
            rutaMapInstance.removeControl(rutaControl);
            rutaControl = null;
        }
        rutaMapInstance.eachLayer(layer => {
            if (layer instanceof L.Marker || layer instanceof L.Polyline) {
                layer.remove();
            }
        });
        const destinosEnRuta = miRuta.map(id => destinos.find(d => d.id === id)).filter(Boolean);
        if (destinosEnRuta.length > 0) {
            const markers = destinosEnRuta.map(d => L.marker(d.coords, { icon: crearIconoPersonalizado(d.categoria) }).addTo(rutaMapInstance).bindPopup(d.nombre));
            const group = new L.featureGroup(markers);
            rutaMapInstance.fitBounds(group.getBounds().pad(0.2));
        }
    }

    function obtenerUbicacionUsuario() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject("Geolocalización no soportada.");
            } else {
                navigator.geolocation.getCurrentPosition(resolve, reject);
            }
        });
    }

    if (calcularRutaBtn) {
        calcularRutaBtn.addEventListener('click', async () => {
            const btnText = calcularRutaBtn.querySelector('span');
            btnText.textContent = 'Obteniendo ubicación...';
            calcularRutaBtn.disabled = true;
            try {
                const position = await obtenerUbicacionUsuario();
                const userLatLng = L.latLng(position.coords.latitude, position.coords.longitude);
                btnText.textContent = 'Calculando ruta...';
                const destinosEnRuta = miRuta.map(id => destinos.find(d => d.id === id)).filter(Boolean);
                const waypoints = [userLatLng, ...destinosEnRuta.map(d => L.latLng(d.coords[0], d.coords[1]))];
                if (rutaControl) {
                    rutaMapInstance.removeControl(rutaControl);
                }
                
                rutaControl = L.Routing.control({ 
                    waypoints, 
                    addWaypoints: false, 
                    lineOptions: { styles: [{ color: '#DC2626', opacity: 0.8, weight: 6 }] },
                    createMarker: () => null
                }).addTo(rutaMapInstance);

                rutaControl.on('routesfound', function(e) {
                    const route = e.routes[0];
                    const totalDistance = (route.summary.totalDistance / 1000).toFixed(1);
                    const totalTime = Math.round(route.summary.totalTime / 60);
                    if(rutaSummary) rutaSummary.innerHTML = `<strong>Distancia Total:</strong> ${totalDistance} km | <strong>Tiempo Estimado:</strong> ${totalTime} min.`;
                    renderizarListaRuta(e);
                    btnText.textContent = 'Recalcular Ruta';
                    calcularRutaBtn.disabled = miRuta.length < 1;
                });
            } catch (error) {
                alert("No se pudo obtener tu ubicación. Por favor, habilita los permisos de localización.");
                btnText.textContent = 'Calcular Ruta';
                calcularRutaBtn.disabled = miRuta.length < 1;
            }
        });
    }
    
    if(rutaList) {
        rutaList.addEventListener('click', e => { 
            const removeBtn = e.target.closest('.remove-from-route-btn'); 
            if(removeBtn) { 
                manejarClickEnAnadirARuta(parseInt(removeBtn.dataset.id)); 
                renderizarListaRuta();
                renderizarMapaRutaConMarcadores();
            } 
        });
    }
    
    // ===== LÓGICA DE LA PÁGINA PRINCIPAL =====
    const destinosGrid = document.getElementById('destinos-grid');
    const tabsContainer = document.getElementById('tabs-container');
    const cuadrantesContainer = document.getElementById('cuadrantes-container');

    function renderDestinos(municipio) {
        if (cuadrantesContainer) {
            cuadrantesContainer.style.display = (municipio === 'Granada') ? 'block' : 'none';
        }
        if (!destinosGrid) return;
        
        destinosGrid.innerHTML = '';
        const destinosFiltrados = destinos.filter(d => d.municipio === municipio);
        
        if (destinosFiltrados.length === 0) {
            destinosGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">No hay destinos para mostrar.</p>`;
        } else {
            destinosFiltrados.forEach(destino => {
                const card = document.createElement('div');
                card.className = 'destination-card';
                card.innerHTML = `
                    <div class="card-image-wrapper">
                        <img src="assets/${destino.imagenes[0]}" alt="${destino.nombre}" class="w-full h-56 object-cover">
                        <div class="tag">${destino.categoria}</div>
                        <div class="absolute top-4 right-4">
                             <button class="add-to-route-btn" data-id="${destino.id}"></button>
                        </div>
                    </div>
                    <div class="card-body cursor-pointer" data-id="${destino.id}">
                        <h5 class="text-lg font-bold mb-2 text-dark hover:text-primary transition-colors">${destino.nombre}</h5>
                        <p class="text-sm mb-3">${destino.descripcionCorta}</p>
                         <div class="distance-placeholder text-sm text-gray-500 font-semibold h-5" data-id="${destino.id}"></div>
                    </div>
                    <div class="card-footer flex justify-between items-center" data-id="${destino.id}">
                        <span class="text-primary font-bold">${destino.municipio}</span>
                        <a href="#" class="btn btn-primary px-3 py-1 text-sm">Ver Más</a>
                    </div>`;
                destinosGrid.appendChild(card);
            });
        }
        actualizarInterfazDeRuta();
        actualizarDistanciasVisibles();
    }

    if (tabsContainer) {
        tabsContainer.addEventListener('click', (e) => { 
            const clickedButton = e.target.closest('.tab-button');
            if (clickedButton) { 
                tabsContainer.querySelector('.active-tab')?.classList.remove('active-tab');
                clickedButton.classList.add('active-tab'); 
                renderDestinos(clickedButton.dataset.municipio); 
            } 
        });
    }

    if(destinosGrid) {
        destinosGrid.addEventListener('click', (e) => {
            const addToRouteBtn = e.target.closest('.add-to-route-btn');
            const cardLink = e.target.closest('.card-body, .card-footer');
            
            if (addToRouteBtn) {
                manejarClickEnAnadirARuta(parseInt(addToRouteBtn.dataset.id));
            } else if (cardLink) {
                e.preventDefault();
                const d = destinos.find(d => d.id === parseInt(cardLink.dataset.id));
                if (d) openModal(d);
            }
        });
    }
    
    const cuadrantesGrid = document.getElementById('cuadrantes-grid');
    const searchCuadrante = document.getElementById('search-cuadrante');
    
    // COPIA Y REEMPLAZA ESTE BLOQUE COMPLETO EN main.js

function renderCuadrantes(filtrados) {
    if (!cuadrantesGrid) return;
    cuadrantesGrid.innerHTML = '';
    if (filtrados.length === 0) {
        cuadrantesGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">No se encontraron resultados.</p>`;
        return;
    }

    filtrados.forEach(c => {
        const card = document.createElement('div');
        const isSpecial = c.esComandante;
        card.className = `cuadrante-card-new ${isSpecial ? 'special-card' : ''}`;

        const barriosHTML = c.esComandante 
            ? `<div class="barrios-list-new"><p class="text-sm text-gray-600">${c.barrios[0]}</p></div>`
            : `<div class="barrios-list-new"><h4>Barrios Cubiertos:</h4><ul>${c.barrios.map(b => `<li>${b}</li>`).join('')}</ul></div>`;
        
        card.innerHTML = `
            <div class="accordion-header">
                <div>
                    <h3 class="text-2xl font-bold">${c.nombre}</h3>
                    <p class="text-primary font-semibold mt-1 flex items-center"><i class="fa fa-phone-alt mr-2 text-sm"></i>${c.telefono}</p>
                </div>
                <i class="fa fa-chevron-down icon-toggle text-xl"></i>
            </div>
            <div class="accordion-content">
                ${barriosHTML}
                <div class="cuadrante-actions grid grid-cols-2 gap-3">
                     <a href="https://wa.me/57${c.telefono}" target="_blank" class="cuadrante-card-button secondary text-sm"><i class="fab fa-whatsapp mr-2"></i>WhatsApp</a>
                     <button class="copy-btn cuadrante-card-button secondary text-sm" data-number="${c.telefono}"><i class="fa fa-copy mr-2"></i>Copiar Teléfono</button>
                </div>
            </div>
        `;
        cuadrantesGrid.appendChild(card);
    });
}

if (searchCuadrante) {
    renderCuadrantes(cuadrantes);
    searchCuadrante.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();
        const filtrados = cuadrantes.filter(c => !term || c.nombre.toLowerCase().includes(term) || c.barrios.some(b => b.toLowerCase().includes(term)));
        renderCuadrantes(filtrados);
    });
}

if (cuadrantesGrid) {
    cuadrantesGrid.addEventListener('click', (e) => {
        const accordionHeader = e.target.closest('.accordion-header');
        if (accordionHeader) {
            const content = accordionHeader.nextElementSibling;
            accordionHeader.classList.toggle('open');
            content.classList.toggle('open');
        }
        
        const copyBtn = e.target.closest('.copy-btn');
        if (copyBtn) {
            navigator.clipboard.writeText(copyBtn.dataset.number).then(() => {
                const originalHTML = copyBtn.innerHTML;
                copyBtn.innerHTML = `<i class="fa fa-check mr-2"></i>¡Copiado!`;
                setTimeout(() => { copyBtn.innerHTML = originalHTML; }, 2000);
            });
        }
    });
}
    if (searchCuadrante) {
        renderCuadrantes(cuadrantes);
        searchCuadrante.addEventListener('input', (e) => { const term = e.target.value.toLowerCase().trim(); const filtrados = cuadrantes.filter(c => !term || c.nombre.toLowerCase().includes(term) || c.barrios.some(b => b.toLowerCase().includes(term))); renderCuadrantes(filtrados); });
    }
    if (cuadrantesGrid) {
        cuadrantesGrid.addEventListener('click', (e) => {
            const toggleBtn = e.target.closest('.toggle-barrios-btn'); if (toggleBtn) { const list = toggleBtn.nextElementSibling; list.classList.toggle('barrios-visible'); toggleBtn.textContent = list.classList.contains('barrios-visible') ? 'Ocultar' : (cuadrantes.find(c => c.id == toggleBtn.dataset.id)?.esComandante ? 'Ver descripción' : 'Ver barrios'); }
            const copyBtn = e.target.closest('.copy-btn');
            if (copyBtn) {
                navigator.clipboard.writeText(copyBtn.dataset.number).then(() => {
                    const originalHTML = copyBtn.innerHTML;
                    copyBtn.innerHTML = `<i class="fa fa-check mr-2"></i>¡Copiado!`;
                    setTimeout(() => { copyBtn.innerHTML = originalHTML; }, 2000);
                });
            }
        });
    }
    
    if (document.getElementById('main-map')) {
        const mainMap = L.map('main-map').setView([3.4, -73.0], 7);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mainMap);
        mainMap.addLayer(mainMapMarkers);
        function actualizarMapaPrincipal() {
            mainMapMarkers.clearLayers();
            destinos.forEach(d => {
                const marker = L.marker(d.coords, { icon: crearIconoPersonalizado(d.categoria) }).bindPopup(`<div class="text-center p-2"><img src="assets/${d.imagenes[0]}" alt="${d.nombre}" class="w-full h-24 object-cover rounded-md mb-2"><b class="text-md">${d.nombre}</b><br><button class="text-primary hover:underline mt-1" data-id="${d.id}">Ver detalles</button></div>`);
                mainMapMarkers.addLayer(marker);
            });
        }
        mainMap.on('popupopen', e => { const btn = e.popup._container.querySelector('button[data-id]'); if (btn) { btn.addEventListener('click', () => { const d = destinos.find(dest => dest.id === parseInt(btn.getAttribute('data-id'))); if (d) openModal(d); }); } });
        actualizarMapaPrincipal();
    }
    

    const modalContainer = document.getElementById('modal-container');
    const closeModalButton = document.getElementById('close-modal-button');
    const modalVideoContainer = document.getElementById('modal-video-container');
    const modalVideoIframe = document.getElementById('modal-video-iframe');
    let modalMapInstance = null; let currentImageIndex = 0; let currentImages = [];
    
    function openModal(d) {
        if (!modalContainer) return;
        document.getElementById('modal-title').textContent = d.nombre;
        document.getElementById('modal-description').innerHTML = d.descripcionLarga;
        if (d.videoId && modalVideoContainer && modalVideoIframe) {
            modalVideoIframe.src = `https://www.youtube.com/embed/${d.videoId}`;
            modalVideoContainer.classList.remove('hidden');
        } else if (modalVideoContainer) {
            modalVideoContainer.classList.add('hidden');
        }
        const modalActivities = document.getElementById('modal-activities');
        modalActivities.innerHTML = '';
        const iconMap = { 'wind': 'wind', 'leaf': 'leaf', 'users': 'users', 'coffee': 'coffee', 'calendar-alt': 'calendar-alt', 'archway': 'archway', 'book-open': 'book-open', 'camera': 'camera', 'info-circle': 'info-circle', 'moon': 'moon', 'sun': 'sun', 'umbrella-beach': 'umbrella-beach', 'fish': 'fish', 'cloud-sun': 'cloud-sun', 'heart': 'heart', 'map-pin': 'map-pin', 'palette': 'palette', 'running': 'running', 'gift': 'gift', 'shopping-basket': 'shopping-basket', 'puzzle-piece': 'puzzle-piece', 'landmark': 'landmark', 'award': 'award', 'eye': 'eye', 'utensils': 'utensils', 'map': 'map', 'theater-masks': 'theater-masks', 'ghost': 'ghost', 'swimmer': 'swimmer', 'spa': 'spa', 'anchor': 'anchor', 'volume-up': 'volume-up', 'search': 'search', 'life-ring': 'life-ring', 'microphone-alt': 'microphone-alt', 'pencil-alt': 'pencil-alt', 'link': 'link', 'home': 'home', 'comment-alt': 'comment-alt', 'paper-plane': 'paper-plane', 'briefcase': 'briefcase', 'plane-departure': 'plane-departure', 'shield-alt': 'shield-alt', 'list-ul': 'list-ul', 'clock': 'clock', 'hand-paper': 'hand-paper', 'shopping-cart': 'shopping-cart', 'door-open': 'door-open', 'arrows-alt-v': 'arrows-alt-v', 'feather-alt': 'feather-alt', 'map-marked-alt': 'map-marked-alt' };
        d.actividades.forEach(act => { 
            const faIcon = iconMap[act.icono] || 'check-circle';
            modalActivities.innerHTML += `<li class="flex items-center space-x-3"><i class="fa fa-${faIcon} w-5 h-5 text-primary"></i><span>${act.texto}</span></li>`; 
        });
        currentImages = d.imagenes; currentImageIndex = 0; updateCarousel();
        abrirModal(modalContainer);
        setTimeout(() => {
            if (document.getElementById('modal-map')) {
                if (modalMapInstance) modalMapInstance.remove();
                modalMapInstance = L.map('modal-map').setView(d.coords, 15);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(modalMapInstance);
                L.marker(d.coords, { icon: crearIconoPersonalizado(d.categoria) }).addTo(modalMapInstance);
                modalMapInstance.invalidateSize();
            }
        }, 100);
    }
    function closeModal() {
        cerrarModal(modalContainer);
        if (modalVideoIframe) modalVideoIframe.src = '';
    }
    function updateCarousel() { if(document.getElementById('carousel-inner')) document.getElementById('carousel-inner').innerHTML = `<img src="assets/${currentImages[currentImageIndex]}" class="w-full h-full object-cover">`; }
    if (document.getElementById('prev-btn')) document.getElementById('prev-btn').addEventListener('click', () => { currentImageIndex = (currentImageIndex > 0) ? currentImageIndex - 1 : currentImages.length - 1; updateCarousel(); });
    if (document.getElementById('next-btn')) document.getElementById('next-btn').addEventListener('click', () => { currentImageIndex = (currentImageIndex < currentImages.length - 1) ? currentImageIndex + 1 : 0; updateCarousel(); });
    if (closeModalButton) closeModalButton.addEventListener('click', closeModal);
    if (modalContainer) modalContainer.addEventListener('click', e => { if (e.target === modalContainer) closeModal(); });

    function haversineDistance(coords1, coords2) { function toRad(x){return x*Math.PI/180;} const R=6371; const dLat=toRad(coords2.latitude-coords1.latitude); const dLon=toRad(coords2.longitude-coords1.longitude); const a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(toRad(coords1.latitude))*Math.cos(toRad(coords2.latitude))*Math.sin(dLon/2)*Math.sin(dLon/2); const c=2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a)); return R*c; }
    function actualizarDistanciasVisibles() { if (!userLocation) return; document.querySelectorAll('.distance-placeholder').forEach(p => { const id = parseInt(p.dataset.id); const d = destinos.find(dest => dest.id === id); if (d) { const dist = haversineDistance(userLocation, { latitude: d.coords[0], longitude: d.coords[1] }); p.innerHTML = `<i class="fa fa-route mr-2"></i> Aprox. a ${dist.toFixed(0)} km de ti`; } }); }
    function solicitarUbicacion() { if (navigator.geolocation) { navigator.geolocation.getCurrentPosition( (pos) => { userLocation = pos.coords; actualizarDistanciasVisibles(); }, (err) => { console.warn("No se pudo obtener la ubicación.", err.message); } ); } }

    // --- Carga Inicial de la Página ---
    cargarRutaGuardada();
    renderDestinos('Granada');
    solicitarUbicacion();


    // ======================================================
    // ===== LÓGICA DEL CALENDARIO DE FERIAS Y FIESTAS ======
    // ======================================================
    for(let i=0;i<12;i++){if(!events[i])events[i]=[];events[i]=events[i].map(e=>({...e,description:e.description||"No hay una descripción detallada disponible para este evento en este momento. ¡Disfruta de la celebración!"}))}
    const calendarGrid=document.getElementById("calendar-grid"),currentMonthYearEl=document.getElementById("current-month-year"),prevMonthBtn=document.getElementById("prev-month"),nextMonthBtn=document.getElementById("next-month"),eventModal=document.getElementById("event-modal"),modalContent=document.getElementById("modal-content"),modalDateEl=document.getElementById("modal-date"),modalBodyEl=document.getElementById("modal-body"),closeModalBtn=document.getElementById("close-modal");let currentDate=new Date(2025,0,1);const monthNames=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];function renderCalendar(){if(!calendarGrid||!currentMonthYearEl)return;const e=currentDate.getFullYear(),t=currentDate.getMonth();currentMonthYearEl.textContent=`${monthNames[t]} ${e}`,calendarGrid.innerHTML="";const o=new Date(e,t,1).getDay(),n=new Date(e,t+1,0).getDate();for(let a=0;a<o;a++){const l=document.createElement("div");calendarGrid.appendChild(l)}for(let s=1;s<=n;s++){const d=document.createElement("div");d.className="day-cell flex items-center justify-center p-1 border rounded-lg cursor-pointer bg-white text-xs sm:text-sm md:text-base",d.textContent=s;const c=new Date;e===c.getFullYear()&&t===c.getMonth()&&s===c.getDate()?d.classList.add("bg-primary","text-white","font-bold"):d.classList.add("border-gray-200");const r=events[t]||[];if(r.some(e=>e.day===s||"all"===e.day)){d.classList.add("font-semibold","text-blue-700","bg-blue-50");const p=document.createElement("div");p.className="event-dot",d.appendChild(p),d.addEventListener("click",()=>showEvents(s,t,e,r))}calendarGrid.appendChild(d)}}
    function showEvents(e,t,o,n){const a=n.filter(t=>t.day===e),l=n.filter(e=>"all"===e.day);modalDateEl.textContent=`${e} de ${monthNames[t]} de ${o}`,modalBodyEl.innerHTML="";const s=[...a,...l],d=new Set;s.length>0?(s.forEach((e,t)=>{if(d.has(e.name))return;let o="";if("all"===e.day)o="Durante todo el mes";else{const a=n.filter(t=>t.name===e.name&&t.city===e.city&&"number"==typeof t.day);if(a.length>0){const l=a.map(e=>e.day),s=Math.min(...l),c=Math.max(...l);o=s===c?`Fecha: ${s} de ${monthNames[t]}`:`Fechas: Del ${s} al ${c} de ${monthNames[t]}`}}const a=document.createElement("div");a.className="rounded-lg bg-gray-50 border border-gray-200 overflow-hidden";const l=document.createElement("div");l.className="p-4 cursor-pointer hover:bg-gray-100",l.innerHTML=` <p class="font-bold text-gray-800">${e.name}</p> <p class="text-sm text-gray-600 flex items-center mt-2"> <i class="fa fa-map-marker-alt mr-2 text-primary"></i> ${e.city} </p> <p class="text-sm text-gray-600 flex items-center mt-2 font-medium"> <i class="fa fa-calendar-alt mr-2 text-gray-500"></i> ${o} </p> `;const s=document.createElement("div");s.className="description px-4 pb-4",s.innerHTML=`<p class="text-sm text-gray-700">${e.description}</p>`,l.addEventListener("click",()=>{s.style.maxHeight?s.style.maxHeight=null:s.style.maxHeight=s.scrollHeight+"px"}),a.appendChild(l),a.appendChild(s),modalBodyEl.appendChild(a),d.add(e.name)}),abrirModal(eventModal),modalContent.classList.remove("scale-95")):modalBodyEl.innerHTML='<p class="text-gray-600">No hay eventos programados para este día.</p>'}
    function closeEventModal(){cerrarModal(eventModal); if(modalContent) modalContent.classList.add("scale-95")}
    if(prevMonthBtn) prevMonthBtn.addEventListener("click",()=>{currentDate.setMonth(currentDate.getMonth()-1),renderCalendar()});
    if(nextMonthBtn) nextMonthBtn.addEventListener("click",()=>{currentDate.setMonth(currentDate.getMonth()+1),renderCalendar()});
    if(closeModalBtn) closeModalBtn.addEventListener("click",closeEventModal);
    if(eventModal) eventModal.addEventListener("click",e=>{e.target===eventModal&&closeEventModal()});
    if(calendarGrid) renderCalendar();

    // ======================================================
    // ===== LÓGICA DE LAS RUTAS TURÍSTICAS (MODAL) ====
    // ======================================================
    
    const tabSugeridas = document.getElementById('tab-sugeridas');
    const tabMiRuta = document.getElementById('tab-mi-ruta');
    const contentSugeridas = document.getElementById('content-sugeridas');
    const contentMiRuta = document.getElementById('content-mi-ruta');

    if (tabSugeridas) {
        tabSugeridas.addEventListener('click', () => {
            if(contentSugeridas) contentSugeridas.style.display = 'flex';
            if(contentMiRuta) contentMiRuta.style.display = 'none';
            tabSugeridas.classList.add('active');
            tabMiRuta.classList.remove('active');
            if (rutasMap) setTimeout(() => rutasMap.invalidateSize(), 1);
        });
    }

    if (tabMiRuta) {
        tabMiRuta.addEventListener('click', () => {
            if(contentSugeridas) contentSugeridas.style.display = 'none';
            if(contentMiRuta) contentMiRuta.style.display = 'flex';
            tabSugeridas.classList.remove('active');
            tabMiRuta.classList.add('active');
            if (rutaMapInstance) setTimeout(() => rutaMapInstance.invalidateSize(), 1);
        });
    }

    let rutasFeatureInitialized = false;
    let rutasMap; 

    function initializeRutasFeature() {
        if (rutasFeatureInitialized || !document.getElementById('map')) return;
        const routesData={villavicencio:{name:"Ruta Villavicencio",subtitle:"La Puerta de Oro del Llano",description:"Descubre la capital del Meta, un epicentro de cultura llanera, gastronomía y naturaleza. Esta ruta te lleva por los sitios más emblemáticos de la ciudad.",stops:[{name:"Centro Histórico y Parques",subtitle:"Corazón de la ciudad",attractions:["Catedral Nuestra Señora del Carmen","Parque Los Libertadores","Monumento a Cristo Rey"],coords:{lat:4.147,lng:-73.637}},{name:"Parque Los Fundadores",subtitle:"Homenaje a la cultura llanera",attractions:["Monumento a los Fundadores","Espacios culturales y de esparcimiento","Ideal para caminatas"],coords:{lat:4.125,lng:-73.639}},{name:"Bioparque Los Ocarros",subtitle:"Ventana a la fauna de la Orinoquía",attractions:["Exhibición de fauna regional","Programas de conservación","Senderos ecológicos"],coords:{lat:4.168,lng:-73.597}},{name:"Parque Las Malocas",subtitle:"La esencia del Llano",attractions:["Espectáculos de coleo y trabajo de llano","Sendero de los Mitos y Leyendas","Gastronomía típica"],coords:{lat:4.095,lng:-73.606}}],waypoints:[L.latLng(4.147,-73.637),L.latLng(4.125,-73.639),L.latLng(4.095,-73.606),L.latLng(4.168,-73.597)]},piedemonte:{name:"Ruta del Piedemonte Llanero",subtitle:"Donde la montaña besa el llano",description:"Esta ruta es una aventura mágica. A medida que te desplazas, el mapa te seguirá, mostrándote dónde se encuentra cada tesoro del Piedemonte.",stops:[{name:"Villavicencio",subtitle:"La Puerta de Oro del Llano",attractions:["Bioparque Los Ocarros","Parque Las Malocas","Mirador de Matapalo"],coords:{lat:4.142,lng:-73.626}},{name:"Acacías",subtitle:"La Ciudad Turística del Meta",attractions:["Malecón Turístico","Festival del Retorno","Helados Artesanales"],coords:{lat:3.989,lng:-73.764}},{name:"Guamal & Cubarral",subtitle:"Tradición y Naturaleza Pura",attractions:["Festival de Colonias (Guamal)","Reserva La Esmeralda (Cubarral)","Fincas Agroturísticas"],coords:{lat:3.84,lng:-73.8}},{name:"El Castillo & Lejanías",subtitle:"El Paraíso de las Aguas Mágicas",attractions:["Rafting en el Río Güejar","Cascadas del Silencio","Piscinas Naturales del Güejar"],coords:{lat:3.55,lng:-73.9}}],waypoints:[L.latLng(4.142,-73.626),L.latLng(3.989,-73.764),L.latLng(3.879,-73.771),L.latLng(3.805,-73.829),L.latLng(3.583,-73.791),L.latLng(3.533,-74.019)]},amanecer:{name:"Ruta del Amanecer Llanero",subtitle:"El encanto de la altillanura",description:"Contempla los más bellos amaneceres y atardeceres en la inmensidad del llano. Una experiencia para conectarse con la naturaleza y la cultura de la Orinoquía.",stops:[{name:"Puerto López",subtitle:"Ombligo de Colombia",attractions:["Obelisco Alto de Menegua","Navegación por el Río Meta","Avistamiento de Toninas (delfines rosados)"],coords:{lat:4.093,lng:-72.963}},{name:"Puerto Gaitán",subtitle:"Paraíso Natural de Colombia",attractions:["Ríos Manacacías y Yucao","Festival de Verano","Puente sobre el río Manacacías"],coords:{lat:4.314,lng:-72.083}}],waypoints:[L.latLng(4.093,-72.963),L.latLng(4.314,-72.083)]},embrujo:{name:"Ruta del Embrujo Llanero",subtitle:"Tradición y cultura del Ariari",description:"Déjate embrujar por los paisajes, la gastronomía y las tradiciones de esta ruta que recorre el corazón del departamento del Meta.",stops:[{name:"Acacías y Guamal",subtitle:"Inicio del Embrujo",attractions:["Complejo Ganadero Rosendo Baquero","Artesanías en Cumare","Balnearios naturales"],coords:{lat:3.93,lng:-73.76}},{name:"San Martín",subtitle:"Cuna de las Cuadrillas",attractions:["Festival Internacional Folclórico y Turístico","Horno de la Historia","Cultura y folclor llanero"],coords:{lat:3.693,lng:-73.696}},{name:"Granada",subtitle:"Capital del Ariari",attractions:["Puente Alcaraván sobre el río Ariari","Festival de Verano del Río Ariari","Centro poblado de Canaguaro"],coords:{lat:3.546,lng:-73.706}},{name:"San Juan de Arama",subtitle:"Puerta de la Macarena",attractions:["Río Güejar y sus atractivos","Mirador y termales","Puente sobre el río Ariari"],coords:{lat:3.37,lng:-73.87}}],waypoints:[L.latLng(3.989,-73.764),L.latLng(3.879,-73.771),L.latLng(3.693,-73.696),L.latLng(3.546,-73.706),L.latLng(3.37,-73.87)]},macarena:{name:"Ruta Sierra de la Macarena",subtitle:"El río de los siete colores",description:"Una expedición a uno de los tesoros naturales más impresionantes del mundo. Un lugar mágico lleno de biodiversidad y paisajes únicos.",stops:[{name:"San Juan de Arama",subtitle:"Entrada a la Sierra",attractions:["Senderismo y naturaleza","Rápidos del río Güejar","Cascada de la Novia"],coords:{lat:3.37,lng:-73.87}},{name:"Vistahermosa",subtitle:"Paisajes por descubrir",attractions:["Ríos Güejar y Ariari","Cascadas naturales","Senderismo de aventura"],coords:{lat:3.125,lng:-73.753}},{name:"La Macarena",subtitle:"Santuario Natural",attractions:["Caño Cristales, el río más hermoso del mundo","El Raudal de Angosturas I","Senderismo y avistamiento de fauna"],coords:{lat:2.181,lng:-73.784}}],waypoints:[L.latLng(3.37,-73.87),L.latLng(3.125,-73.753),L.latLng(2.181,-73.784)]}};
        const isMobile=window.innerWidth<768;rutasMap=L.map("map",{scrollWheelZoom:!isMobile}).setView([3.85,-73.8],8),L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(rutasMap);let currentMarkers=[],routingControl=null,intersectionObserver=null;const routeMenu=document.getElementById("route-menu"),routeContent=document.getElementById("route-content"),mainTitle=document.getElementById("main-title"),mainSubtitle=document.getElementById("main-subtitle"),mobilePanel=document.getElementById("mobile-info-panel"),mobilePanelContent=document.getElementById("mobile-panel-content"),mobilePanelClose=document.getElementById("mobile-panel-close");function loadRoute(e){const t=routesData[e];if(!t)return;mainTitle.textContent=t.name,mainSubtitle.textContent=t.subtitle,routeContent.innerHTML="",currentMarkers.forEach(e=>rutasMap.removeLayer(e)),currentMarkers=[],routingControl&&(rutasMap.removeControl(routingControl),routingControl=null),intersectionObserver&&intersectionObserver.disconnect();let o="";isMobile||(o=`<section class="mb-10" id="intro"><div class="bg-white rounded-2xl shadow-lg p-6 text-center"><p class="text-lg text-gray-700 leading-relaxed">${t.description}</p></div></section><div class="relative"><div class="absolute left-5 top-2 h-full w-0.5 bg-gray-200"></div><div class="space-y-12">`,t.stops.forEach((e,t)=>{o+=`<div id="stop-${t}" class="relative route-stop" data-index="${t}"><div class="flex items-start"><div class="flex-shrink-0 z-10 flex items-center justify-center icon-circle bg-primary text-white rounded-full shadow-md w-10 h-10 transition-transform duration-300"><i class="fa fa-map-marker-alt"></i></div><div class="ml-6 md:ml-8 flex-grow content-container"><h2 class="text-2xl font-bold text-gray-800 transition-colors">${t+1}. ${e.name}</h2><p class="text-md text-gray-600">${e.subtitle}</p><div class="mt-4 bg-gray-50 rounded-xl p-6 border"><h3 class="font-semibold text-lg mb-3 text-primary">Imperdibles:</h3><ul class="list-disc list-inside space-y-2 text-gray-700">${e.attractions.map(e=>`<li><span class="font-semibold">${e.split(":")[0]}</span> ${e.split(":")[1]?": "+e.split(":")[1]:""}</li>`).join("")}</ul></div></div></div></div>`}),o+="</div></div>",routeContent.innerHTML=o),t.stops.forEach((o,n)=>{const i=L.marker([o.coords.lat,o.coords.lng]).addTo(rutasMap).bindPopup(`<b class="text-primary">${o.name}</b>`);i.on("click",()=>{if(isMobile){const o=routesData[e].stops[n];mobilePanelContent.innerHTML=`<h2 class="text-2xl font-bold text-gray-800">${o.name}</h2><p class="text-md text-gray-600 mb-4">${o.subtitle}</p><div class="mt-4 bg-gray-50 rounded-xl p-6 border"><h3 class="font-semibold text-lg mb-3 text-primary">Imperdibles:</h3><ul class="list-disc list-inside space-y-2 text-gray-700">${o.attractions.map(e=>`<li><span class="font-semibold">${e.split(":")[0]}</span> ${e.split(":")[1]?": "+e.split(":")[1]:""}</li>`).join("")}</ul></div>`,mobilePanel.classList.add("is-active")}else{const e=document.getElementById(`stop-${n}`);e&&e.scrollIntoView({behavior:"smooth",block:"center"})}}),currentMarkers.push(i)}),routingControl=L.Routing.control({waypoints:t.waypoints,addWaypoints:!1,lineOptions:{styles:[{color:"#DC2626",opacity:.8,weight:6}]},createMarker:()=>null}).addTo(rutasMap),routingControl.on("routesfound",e=>{const t=e.routes[0].summary,o=Math.round(t.totalTime/60),n=Math.floor(o/60),i=o%60,s=(t.totalDistance/1e3).toFixed(1);const summaryEl=document.getElementById("route-summary-sugeridas");if(summaryEl)summaryEl.innerHTML=`<p class="font-semibold"><span class="text-primary">${s} km</span><span class="text-gray-400 mx-1">|</span><span class="text-primary">${n}h ${i}min</span></p>`,rutasMap.fitBounds(L.latLngBounds(t.waypoints).pad(.1))}),isMobile||(intersectionObserver=new IntersectionObserver(e=>{e.forEach(e=>{const o=e.target,n=parseInt(o.dataset.index);e.isIntersecting?(o.classList.add("is-active"),rutasMap.flyTo([t.stops[n].coords.lat,t.stops[n].coords.lng],11,{duration:1}),currentMarkers[n].openPopup()):o.classList.remove("is-active")})},{rootMargin:"-50% 0px -50% 0px",threshold:0}),document.querySelectorAll(".route-stop").forEach(e=>intersectionObserver.observe(e))),document.querySelectorAll(".route-nav-btn").forEach(t=>{t.classList.toggle("active",t.dataset.route===e)})}
        if(isMobile && mobilePanelClose) mobilePanelClose.addEventListener("click",()=>mobilePanel.classList.remove("is-active"));
        if (routeMenu) {
            Object.keys(routesData).forEach(e=>{const t=document.createElement("button");t.textContent=routesData[e].name.replace("Ruta ","").replace("del ",""),t.dataset.route=e,t.className="route-nav-btn px-4 py-2 text-sm font-semibold text-gray-600 bg-white rounded-full shadow-sm hover:bg-gray-100",t.addEventListener("click",()=>loadRoute(e)),routeMenu.appendChild(t)});
            loadRoute("villavicencio");
        }
        rutasFeatureInitialized=true;
    }
});

