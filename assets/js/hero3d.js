/* Home hero: rotatable 3D model of the IA Building.
   Model: Minh's Rhino model (02 Class material (from Drive)/3D model source (Minh)/20261128 IA Building model.3dm, outside this folder), exterior layers only,
   exported to glTF and embedded in assets/models/ia-building.glb.js so it works offline (file://).
   Libraries: three.js r128, OrbitControls and GLTFLoader in assets/vendor/.
   LEED.hero3d(figure): the photo stays until the model is ready; if WebGL or loading fails, the photo stays. */
(function () {
  "use strict";
  window.LEED = window.LEED || {};
  var MODEL_SRC = "assets/models/ia-building.glb.js";

  function loadScript(src, done, fail) {
    var s = document.createElement("script");
    s.src = src; s.async = true; s.onload = done; s.onerror = fail;
    document.head.appendChild(s);
  }
  function b64ToBuffer(b64) {
    var bin = atob(b64), n = bin.length, bytes = new Uint8Array(n);
    for (var i = 0; i < n; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  function webgl() {
    try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl"))); }
    catch (e) { return false; }
  }

  LEED.hero3d = function (fig) {
    var THREE = window.THREE;
    if (!fig || !THREE || !THREE.OrbitControls || !THREE.GLTFLoader || !webgl()) return;
    fig.classList.add("is-loading");

    function withModel(cb) {
      if (window.IA_MODEL_GLB) return cb();
      loadScript(MODEL_SRC, cb, function () { fig.classList.remove("is-loading"); });
    }

    withModel(function () {
      new THREE.GLTFLoader().parse(b64ToBuffer(window.IA_MODEL_GLB), "", function (gltf) {
        window.IA_MODEL_GLB = null; /* free the text copy */
        mount(fig, gltf.scene);
      }, function () { fig.classList.remove("is-loading"); });
    });
  };

  function mount(fig, model) {
    var THREE = window.THREE;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { fig.classList.remove("is-loading"); return; }

    var host = document.createElement("div");
    host.className = "hero3d";
    host.setAttribute("role", "img");
    host.setAttribute("aria-label", "Rotatable 3D model of the IA Building at NTUST, with its beige cladding, street front and bridge to the TR Building");
    var ui = document.createElement("div");
    ui.className = "hero3d-ui";
    ui.innerHTML = '<button type="button" class="hero3d-btn" data-act="spin" aria-pressed="' + (!reduce) + '">' + (reduce ? "Rotate" : "Pause") + "</button>" +
      '<button type="button" class="hero3d-btn" data-act="reset">Reset view</button>';
    var cap = document.createElement("figcaption");
    cap.className = "hero3d-cap";
    cap.innerHTML = '<span class="hero3d-hint">Drag to turn · click, then scroll to zoom</span><span>3D model: Minh</span>';

    fig.innerHTML = "";
    fig.classList.remove("is-loading");
    fig.classList.add("is-3d");
    fig.appendChild(host); fig.appendChild(ui); fig.appendChild(cap);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(30, 1, 0.5, 2000);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4bc, 0.9));
    var sun = new THREE.DirectionalLight(0xfff4e2, 0.9); sun.position.set(-40, 80, 60); scene.add(sun);
    var fill = new THREE.DirectionalLight(0xdfe8ff, 0.3); fill.position.set(50, 30, -40); scene.add(fill);
    scene.add(model);

    /* Frame the tower (the part above ground), not the whole street. */
    var box = new THREE.Box3().setFromObject(model);
    var size = box.getSize(new THREE.Vector3());
    var centre = box.getCenter(new THREE.Vector3());
    var target = new THREE.Vector3(centre.x, Math.max(0, box.min.y) + size.y * 0.45, centre.z);
    var radius = Math.max(size.x, size.y, size.z);

    var controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = radius * 0.6; controls.maxDistance = radius * 3;
    controls.autoRotate = !reduce; controls.autoRotateSpeed = 0.7;
    /* The model sits in the page flow: the wheel scrolls the page until the visitor clicks the model. */
    controls.enableZoom = false;
    host.addEventListener("pointerdown", function () { controls.enableZoom = true; });
    host.addEventListener("pointerleave", function () { controls.enableZoom = false; });

    function home() {
      var w = host.clientWidth || 1, h = host.clientHeight || 1;
      var d = radius * (w / h < 0.9 ? 2.7 : 2.2);
      camera.position.set(target.x + d * 0.62, target.y + d * 0.32, target.z + d * 0.72);
      controls.target.copy(target); controls.update();
    }
    function resize() {
      var w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    if (window.ResizeObserver) new ResizeObserver(resize).observe(host); else window.addEventListener("resize", resize);
    resize(); home();

    var spinBtn = ui.querySelector('[data-act="spin"]');
    function setSpin(on) { controls.autoRotate = on; spinBtn.setAttribute("aria-pressed", String(on)); spinBtn.textContent = on ? "Pause" : "Rotate"; }
    spinBtn.addEventListener("click", function () { setSpin(!controls.autoRotate); });
    ui.querySelector('[data-act="reset"]').addEventListener("click", home);
    controls.addEventListener("start", function () { if (controls.autoRotate) setSpin(false); });

    /* Draw only while the hero is on screen. */
    var visible = true;
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(host);
    (function loop() {
      requestAnimationFrame(loop);
      if (!visible) return;
      controls.update();
      renderer.render(scene, camera);
    })();
  }
})();
