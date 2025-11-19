

const hero3DModel = document.querySelector('.hero-3d-model');

let scene, camera, renderer, headphone;

function init() {
    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(75, hero3DModel.clientWidth / hero3DModel.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 2);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(hero3DModel.clientWidth, hero3DModel.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    hero3DModel.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(1, 1, 1).normalize();
    scene.add(directionalLight);

    // GLTF Loader
    const loader = new GLTFLoader();
    loader.load(
        'assets/headphone.glb',
        (gltf) => {
            headphone = gltf.scene;
            headphone.scale.set(1, 1, 1);
            scene.add(headphone);
        },
        undefined,
        (error) => {
            console.error('An error occurred while loading the GLTF model:', error);
            // Fallback for low-power devices or loading errors
            const fallbackImage = document.createElement('img');
            fallbackImage.src = 'assets/headphone-static.png'; // Placeholder static image
            fallbackImage.alt = 'Headphone 3D Model';
            fallbackImage.classList.add('fallback-headphone-image');
            hero3DModel.innerHTML = ''; // Clear 3D canvas if any
            hero3DModel.appendChild(fallbackImage);
        }
    );

    // Handle window resize
    window.addEventListener('resize', onWindowResize, false);
    hero3DModel.addEventListener('mousemove', onMouseMove, false);
    hero3DModel.addEventListener('mouseleave', onMouseLeave, false);

    animate();
}

function onWindowResize() {
    camera.aspect = hero3DModel.clientWidth / hero3DModel.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(hero3DModel.clientWidth, hero3DModel.clientHeight);
}

let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

function onMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) / 200;
    mouseY = (event.clientY - windowHalfY) / 200;
}

function onMouseLeave() {
    mouseX = 0;
    mouseY = 0;
}

function animate() {
    requestAnimationFrame(animate);

    if (headphone) {
        targetX = mouseX * 0.5;
        targetY = mouseY * 0.5;

        headphone.rotation.y += 0.005; // Subtle idle rotation
        headphone.rotation.x += (targetY - headphone.rotation.x) * 0.05; // Hover tilt
        headphone.rotation.y += (targetX - headphone.rotation.y) * 0.05; // Hover tilt
    }

    renderer.render(scene, camera);
}

init();